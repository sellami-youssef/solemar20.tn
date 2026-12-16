import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  APIProvider,
  Map as GoogleMapView,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  MapPin,
  Phone,
  Search,
  Navigation,
  Building2,
  X,
  Compass,
  Loader2,
  Info,
} from 'lucide-react';
import {
  Language,
  PageRoute,
  SOLEMAR_STORES,
  StoreLocation,
  TUNISIA_WILAYAS,
} from '../data/solemarData';

interface StoresPageProps {
  lang: Language;
  onNavigate?: (page: PageRoute) => void;
}

interface ResolvedStoreCoords {
  lat: number;
  lng: number;
  formattedAddress?: string;
  ts: number;
}

type CoordsCacheMap = Record<string, ResolvedStoreCoords>;

const CACHE_KEY = 'solemar_store_coords_v1';
const CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 calendar days per Google Maps ToS
const TUNISIA_VIEWPORT_CENTER = { lat: 35.15, lng: 9.85 };
const TUNISIA_DEFAULT_ZOOM = 6.5;

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function loadCachedCoordinates(): CoordsCacheMap {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as CoordsCacheMap;
    if (!parsed || typeof parsed !== 'object') return {};
    const now = Date.now();
    const valid: CoordsCacheMap = {};
    for (const [key, entry] of Object.entries(parsed)) {
      if (
        entry &&
        typeof entry.lat === 'number' &&
        typeof entry.lng === 'number' &&
        typeof entry.ts === 'number' &&
        now - entry.ts < CACHE_TTL_MS
      ) {
        valid[key] = entry;
      }
    }
    return valid;
  } catch {
    return {};
  }
}

function persistCachedCoordinates(cache: CoordsCacheMap) {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    // Ignore storage quota errors
  }
}

function buildDirectionsUrl(store: StoreLocation): string {
  const query = encodeURIComponent(`${store.address}, ${store.wilaya}, Tunisie`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

function isQuotaError(err: unknown): boolean {
  const msg = String(err instanceof Error ? err.message : err).toUpperCase();
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('429') ||
    msg.includes('QUOTA')
  );
}

interface StoreMarkerProps {
  store: StoreLocation;
  position: { lat: number; lng: number };
  isSelected: boolean;
  onSelect: (store: StoreLocation, marker: google.maps.marker.AdvancedMarkerElement) => void;
}

const StoreAdvancedMarker: React.FC<StoreMarkerProps> = ({
  store,
  position,
  isSelected,
  onSelect,
}) => {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <AdvancedMarker
      ref={markerRef}
      position={position}
      title={`SOLEMAR — ${store.name}`}
      zIndex={isSelected ? 1000 : store.isHeadquarters ? 200 : 10}
      onClick={() => {
        if (marker) {
          onSelect(store, marker);
        }
      }}
    >
      <Pin
        background={isSelected ? '#122B5C' : '#E1007A'}
        borderColor={isSelected ? '#E1007A' : '#122B5C'}
        glyphColor="#FFFFFF"
        scale={isSelected ? 1.22 : 1}
      />
    </AdvancedMarker>
  );
};

interface MapWorkspaceProps {
  lang: Language;
  filteredStores: StoreLocation[];
  selectedStore: StoreLocation | null;
  selectedWilaya: string;
  coordsMap: CoordsCacheMap;
  resolvingId: string | null;
  activeMarker: google.maps.marker.AdvancedMarkerElement | null;
  infoWindowOpen: boolean;
  onSelectFromMap: (
    store: StoreLocation,
    marker: google.maps.marker.AdvancedMarkerElement,
  ) => void;
  onCloseInfoWindow: () => void;
  onRegisterMarkerCallback?: (fn: (storeId: string) => void) => void;
}

const StoreMapCanvas: React.FC<MapWorkspaceProps> = ({
  lang,
  filteredStores,
  selectedStore,
  selectedWilaya,
  coordsMap,
  resolvingId,
  activeMarker,
  infoWindowOpen,
  onSelectFromMap,
  onCloseInfoWindow,
}) => {
  const map = useMap();

  // Fit bounds when Wilaya filter changes and resolved coordinates exist
  useEffect(() => {
    if (!map) return;
    if (selectedStore && coordsMap[selectedStore.id]) {
      return;
    }

    const resolvedFiltered = filteredStores
      .map((s) => coordsMap[s.id])
      .filter((c): c is ResolvedStoreCoords => Boolean(c));

    if (resolvedFiltered.length === 0) return;

    if (resolvedFiltered.length === 1) {
      map.panTo({ lat: resolvedFiltered[0].lat, lng: resolvedFiltered[0].lng });
      map.setZoom(13);
      return;
    }

    const bounds = new google.maps.LatLngBounds();
    for (const pos of resolvedFiltered) {
      bounds.extend({ lat: pos.lat, lng: pos.lng });
    }
    map.fitBounds(bounds, { top: 48, right: 48, bottom: 48, left: 48 });
  }, [map, selectedWilaya, filteredStores, coordsMap, selectedStore]);

  // Pan and zoom smoothly when a store is explicitly selected
  useEffect(() => {
    if (!map || !selectedStore) return;
    const coords = coordsMap[selectedStore.id];
    if (!coords) return;
    map.panTo({ lat: coords.lat, lng: coords.lng });
    map.setZoom(14);
  }, [map, selectedStore, coordsMap]);

  const handleResetView = () => {
    if (!map) return;
    onCloseInfoWindow();
    const resolvedFiltered = filteredStores
      .map((s) => coordsMap[s.id])
      .filter((c): c is ResolvedStoreCoords => Boolean(c));

    if (resolvedFiltered.length > 1) {
      const bounds = new google.maps.LatLngBounds();
      for (const pos of resolvedFiltered) {
        bounds.extend({ lat: pos.lat, lng: pos.lng });
      }
      map.fitBounds(bounds, { top: 48, right: 48, bottom: 48, left: 48 });
    } else {
      map.panTo(TUNISIA_VIEWPORT_CENTER);
      map.setZoom(TUNISIA_DEFAULT_ZOOM);
    }
  };

  const resolvedCount = filteredStores.filter((s) => Boolean(coordsMap[s.id])).length;

  return (
    <div className="relative w-full h-[460px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
      <GoogleMapView
        mapId="DEMO_MAP_ID"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        defaultCenter={TUNISIA_VIEWPORT_CENTER}
        defaultZoom={TUNISIA_DEFAULT_ZOOM}
        gestureHandling="greedy"
        mapTypeControl={false}
        streetViewControl={false}
        style={{ width: '100%', height: '100%' }}
        onClick={onCloseInfoWindow}
      >
        {filteredStores.map((store) => {
          const coords = coordsMap[store.id];
          if (!coords) return null;
          return (
            <StoreAdvancedMarker
              key={store.id}
              store={store}
              position={{ lat: coords.lat, lng: coords.lng }}
              isSelected={selectedStore?.id === store.id}
              onSelect={onSelectFromMap}
            />
          );
        })}

        {infoWindowOpen && selectedStore && coordsMap[selectedStore.id] && (
          <InfoWindow
            anchor={activeMarker || undefined}
            position={
              activeMarker
                ? undefined
                : {
                    lat: coordsMap[selectedStore.id].lat,
                    lng: coordsMap[selectedStore.id].lng,
                  }
            }
            pixelOffset={[0, -6]}
            onCloseClick={onCloseInfoWindow}
          >
            <div className="max-w-[260px] p-1 space-y-2 text-slate-900">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E1007A]">
                  {lang === 'ar' ? selectedStore.wilayaAr : selectedStore.wilaya}
                </span>
                {selectedStore.isHeadquarters && (
                  <span className="text-[10px] font-semibold bg-[#122B5C] text-white px-2 py-0.5 rounded">
                    {lang === 'ar' ? 'المقر والمصنع' : 'Usine & Siège'}
                  </span>
                )}
              </div>
              <h3 className="text-sm font-bold text-[#122B5C]">
                SOLEMAR — {lang === 'ar' ? selectedStore.nameAr : selectedStore.name}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">{selectedStore.address}</p>
              <div className="pt-1 flex flex-wrap gap-2 text-xs font-medium text-[#122B5C] tabular-nums">
                {selectedStore.phones.map((ph) => (
                  <a
                    key={ph}
                    href={`tel:+216${ph.replace(/\s+/g, '')}`}
                    dir="ltr"
                    className="hover:text-[#E1007A] underline"
                  >
                    {ph}
                  </a>
                ))}
              </div>
              <a
                href={buildDirectionsUrl(selectedStore)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E1007A] hover:underline pt-1"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                {lang === 'ar' ? 'الاتجاهات عبر خرائط جوجل' : 'Itinéraire Google Maps'}
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMapView>

      {/* Compact map overlay controls */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-xs border border-slate-200/90 shadow-xs text-xs font-medium text-[#122B5C]">
          {resolvingId ? (
            <>
              <Loader2 className="w-3.5 h-3.5 text-[#E1007A] animate-spin" aria-hidden="true" />
              <span>
                {lang === 'ar'
                  ? `جاري تحديد المواقع (${resolvedCount}/${filteredStores.length})...`
                  : `Localisation (${resolvedCount}/${filteredStores.length})...`}
              </span>
            </>
          ) : (
            <>
              <MapPin className="w-3.5 h-3.5 text-[#E1007A]" aria-hidden="true" />
              <span className="tabular-nums">
                {lang === 'ar'
                  ? `${resolvedCount} نقاط محددة على الخريطة`
                  : `${resolvedCount} point${resolvedCount > 1 ? 's' : ''} affiché${resolvedCount > 1 ? 's' : ''}`}
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleResetView}
          className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 hover:bg-white border border-slate-200/90 shadow-xs text-xs font-semibold text-[#122B5C] transition-colors cursor-pointer"
        >
          <Compass className="w-3.5 h-3.5 text-[#E1007A]" aria-hidden="true" />
          {lang === 'ar' ? 'نظرة شاملة' : 'Vue globale'}
        </button>
      </div>
    </div>
  );
};

interface LocatorOrchestratorProps {
  lang: Language;
  onNavigate?: (page: PageRoute) => void;
}

const LocatorOrchestrator: React.FC<LocatorOrchestratorProps> = ({ lang }) => {
  const placesLibrary = useMapsLibrary('places');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWilaya, setSelectedWilaya] = useState<string>('all');
  const [selectedStoreId, setSelectedStoreId] = useState<string | null>(null);
  const [expandedDetailId, setExpandedDetailId] = useState<string | null>(null);
  const [activeMarker, setActiveMarker] =
    useState<google.maps.marker.AdvancedMarkerElement | null>(null);
  const [infoWindowOpen, setInfoWindowOpen] = useState(false);

  const [coordsMap, setCoordsMap] = useState<CoordsCacheMap>(() => loadCachedCoordinates());
  const [resolvingId, setResolvingId] = useState<string | null>(null);

  const coordsRef = useRef<CoordsCacheMap>(coordsMap);
  useEffect(() => {
    coordsRef.current = coordsMap;
  }, [coordsMap]);

  const inFlightIdsRef = useRef<Record<string, boolean>>({});
  const attemptedIdsRef = useRef<Record<string, boolean>>({});
  const quotaHaltedRef = useRef(false);

  // Filter stores by selected Wilaya and text query (matches name, wilaya, address, phones)
  const filteredStores = useMemo(() => {
    const q = normalizeText(searchQuery);
    return SOLEMAR_STORES.filter((store) => {
      if (selectedWilaya !== 'all' && store.wilaya !== selectedWilaya) {
        return false;
      }
      if (!q) return true;
      const wilayaObj = TUNISIA_WILAYAS.find((w) => w.id === store.wilaya);
      const haystack = normalizeText(
        [
          store.name,
          store.nameAr,
          store.wilaya,
          store.wilayaAr,
          store.address,
          store.phones.join(' '),
          ...(wilayaObj ? wilayaObj.aliases : []),
        ].join(' '),
      );
      return haystack.includes(q);
    });
  }, [searchQuery, selectedWilaya]);

  const selectedStore = useMemo(
    () => SOLEMAR_STORES.find((s) => s.id === selectedStoreId) ?? null,
    [selectedStoreId],
  );

  // Resolve a single store via Places API (New) Place.searchByText
  const resolveStoreLocation = useCallback(
    async (store: StoreLocation): Promise<ResolvedStoreCoords | null> => {
      if (!placesLibrary || quotaHaltedRef.current) return null;
      if (coordsRef.current[store.id]) return coordsRef.current[store.id];
      if (inFlightIdsRef.current[store.id] || attemptedIdsRef.current[store.id]) {
        return null;
      }

      inFlightIdsRef.current[store.id] = true;
      setResolvingId(store.id);

      const queryWithAddress = `${store.address}, ${store.wilaya}, Tunisie`;
      const fallbackQuery = `${store.name}, ${store.wilaya}, Tunisie`;

      try {
        let resultPlaces: google.maps.places.Place[] = [];

        const firstResp = await placesLibrary.Place.searchByText({
          textQuery: queryWithAddress,
          fields: ['location', 'formattedAddress', 'displayName'],
          region: 'tn',
          maxResultCount: 1,
        });
        resultPlaces = firstResp.places ?? [];

        if (!resultPlaces[0]?.location) {
          const fallbackResp = await placesLibrary.Place.searchByText({
            textQuery: fallbackQuery,
            fields: ['location', 'formattedAddress', 'displayName'],
            region: 'tn',
            maxResultCount: 1,
          });
          resultPlaces = fallbackResp.places ?? [];
        }

        const matched = resultPlaces[0];
        if (matched?.location) {
          const lat =
            typeof matched.location.lat === 'function'
              ? matched.location.lat()
              : Number(matched.location.lat);
          const lng =
            typeof matched.location.lng === 'function'
              ? matched.location.lng()
              : Number(matched.location.lng);

          if (Number.isFinite(lat) && Number.isFinite(lng)) {
            const entry: ResolvedStoreCoords = {
              lat,
              lng,
              formattedAddress: matched.formattedAddress ?? undefined,
              ts: Date.now(),
            };
            const updated: CoordsCacheMap = {
              ...coordsRef.current,
              [store.id]: entry,
            };
            coordsRef.current = updated;
            setCoordsMap(updated);
            persistCachedCoordinates(updated);
            return entry;
          }
        }
        return null;
      } catch (err) {
        if (isQuotaError(err)) {
          quotaHaltedRef.current = true;
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        return null;
      } finally {
        attemptedIdsRef.current[store.id] = true;
        delete inFlightIdsRef.current[store.id];
        setResolvingId((prev) => (prev === store.id ? null : prev));
      }
    },
    [placesLibrary],
  );

  // Sequentially resolve uncached stores in the current filtered list (primitive key dependency)
  const filteredIdsKey = useMemo(
    () => filteredStores.map((s) => s.id).join(','),
    [filteredStores],
  );

  useEffect(() => {
    if (!placesLibrary || quotaHaltedRef.current || !filteredIdsKey) return;
    let cancelled = false;

    const queueIds = filteredIdsKey.split(',');

    const runQueue = async () => {
      for (const id of queueIds) {
        if (cancelled || quotaHaltedRef.current) break;
        if (coordsRef.current[id] || attemptedIdsRef.current[id]) continue;
        const store = SOLEMAR_STORES.find((s) => s.id === id);
        if (!store) continue;
        await resolveStoreLocation(store);
      }
    };

    void runQueue();

    return () => {
      cancelled = true;
    };
  }, [placesLibrary, filteredIdsKey, resolveStoreLocation]);

  const handleSelectStoreCard = useCallback(
    async (store: StoreLocation, toggleDetails = false) => {
      setSelectedStoreId(store.id);
      setActiveMarker(null);
      setInfoWindowOpen(true);
      if (toggleDetails) {
        setExpandedDetailId((prev) => (prev === store.id ? null : store.id));
      }
      if (!coordsRef.current[store.id]) {
        await resolveStoreLocation(store);
      }
    },
    [resolveStoreLocation],
  );

  const handleSelectFromMap = useCallback(
    (store: StoreLocation, marker: google.maps.marker.AdvancedMarkerElement) => {
      setSelectedStoreId(store.id);
      setExpandedDetailId(store.id);
      setActiveMarker(marker);
      setInfoWindowOpen(true);
    },
    [],
  );

  const handleWilayaChange = (wilayaId: string) => {
    setSelectedWilaya(wilayaId);
    setSelectedStoreId(null);
    setActiveMarker(null);
    setInfoWindowOpen(false);
  };

  return (
    <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-8">
      {/* Search by Wilaya & Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSelectedStoreId(null);
                setInfoWindowOpen(false);
              }}
              placeholder={
                lang === 'ar'
                  ? 'ابحث بالولاية، المدينة، العنوان أو رقم الهاتف (مثال: صفاقس، تونس، نابل...)'
                  : 'Rechercher par wilaya, ville, adresse ou téléphone (ex : Tunis, Sfax, Nabeul...)'
              }
              aria-label={
                lang === 'ar' ? 'البحث عن نقاط البيع حسب الولاية' : 'Rechercher un point de vente par wilaya'
              }
              className="w-full ps-10 pe-10 py-3 rounded-xl border border-slate-200 bg-[#FAFBFC] text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E1007A]/30 focus:border-[#E1007A] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={lang === 'ar' ? 'مسح البحث' : 'Effacer la recherche'}
                className="absolute top-1/2 -translate-y-1/2 end-3 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0 text-sm text-slate-600 tabular-nums">
            <span className="font-semibold text-[#122B5C]">
              {filteredStores.length}
            </span>
            <span>
              {lang === 'ar'
                ? 'متجر متاح'
                : `magasin${filteredStores.length > 1 ? 's' : ''} trouvé${filteredStores.length > 1 ? 's' : ''}`}
            </span>
          </div>
        </div>

        {/* Wilaya Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-1" role="tablist" aria-label="Filtrer par wilaya">
          <button
            type="button"
            role="tab"
            aria-selected={selectedWilaya === 'all'}
            onClick={() => handleWilayaChange('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              selectedWilaya === 'all'
                ? 'bg-[#122B5C] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {lang === 'ar'
              ? `كل الولايات (${SOLEMAR_STORES.length})`
              : `Toutes les wilayas (${SOLEMAR_STORES.length})`}
          </button>

          {TUNISIA_WILAYAS.map((wilaya) => {
            const count = SOLEMAR_STORES.filter((s) => s.wilaya === wilaya.id).length;
            const active = selectedWilaya === wilaya.id;
            return (
              <button
                key={wilaya.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleWilayaChange(wilaya.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                  active
                    ? 'bg-[#E1007A] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {lang === 'ar' ? wilaya.labelAr : wilaya.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2-Column Store Locator Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Store List ("Nos magasins") */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="font-display text-2xl font-semibold text-[#122B5C]">
              {lang === 'ar' ? 'مغازاتنا' : 'Nos magasins'}
            </h2>
            {selectedWilaya !== 'all' && (
              <button
                type="button"
                onClick={() => handleWilayaChange('all')}
                className="text-xs font-semibold text-[#E1007A] hover:underline cursor-pointer"
              >
                {lang === 'ar' ? 'عرض الكل' : 'Voir tous les magasins'}
              </button>
            )}
          </div>

          {filteredStores.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-3">
              <MapPin className="w-8 h-8 text-slate-300 mx-auto" aria-hidden="true" />
              <p className="text-sm font-semibold text-[#122B5C]">
                {lang === 'ar'
                  ? 'لم يتم العثور على نقاط بيع مطابقة لبحثك.'
                  : 'Aucun point de vente ne correspond à votre recherche.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  handleWilayaChange('all');
                }}
                className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#122B5C] rounded-lg cursor-pointer"
              >
                {lang === 'ar' ? 'إعادة ضبط البحث' : 'Réinitialiser les filtres'}
              </button>
            </div>
          ) : (
            <div className="space-y-3 lg:max-h-[640px] lg:overflow-y-auto lg:pe-2">
              {filteredStores.map((store) => {
                const isSelected = selectedStoreId === store.id;
                const isExpanded = expandedDetailId === store.id;
                const resolved = coordsMap[store.id];

                return (
                  <article
                    key={store.id}
                    className={`rounded-2xl border transition-all duration-200 bg-white p-5 space-y-3 ${
                      isSelected
                        ? 'border-[#E1007A] ring-2 ring-[#E1007A]/15 shadow-sm'
                        : 'border-slate-200/90 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#E1007A]">
                            {lang === 'ar' ? store.wilayaAr : store.wilaya}
                          </span>
                          {store.isHeadquarters && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#122B5C] bg-[#122B5C]/8 px-2 py-0.5 rounded">
                              <Building2 className="w-3 h-3" aria-hidden="true" />
                              {lang === 'ar' ? 'المقر الرئيسي' : 'Siège & Usine'}
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-bold text-[#122B5C]">
                          {lang === 'ar' ? store.nameAr : store.name}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => void handleSelectStoreCard(store, false)}
                        className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#122B5C] text-white'
                            : 'bg-[#F9EBF0] text-[#E1007A] hover:bg-[#E1007A] hover:text-white'
                        }`}
                      >
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        {lang === 'ar' ? 'عرض على الخريطة' : 'Carte'}
                      </button>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed flex items-start gap-2">
                      <MapPin
                        className="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{store.address}</span>
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[#122B5C] font-medium tabular-nums">
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
                        <Phone className="w-3.5 h-3.5 text-[#E1007A]" aria-hidden="true" />
                        {lang === 'ar' ? 'الهاتف:' : 'Tél :'}
                      </span>
                      {store.phones.map((phone, idx) => (
                        <React.Fragment key={phone}>
                          {idx > 0 && <span className="text-slate-300">/</span>}
                          <a
                            href={`tel:+216${phone.replace(/\s+/g, '')}`}
                            dir="ltr"
                            className="hover:text-[#E1007A] transition-colors"
                          >
                            {phone}
                          </a>
                        </React.Fragment>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => void handleSelectStoreCard(store, true)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#122B5C] hover:text-[#E1007A] transition-colors cursor-pointer"
                      >
                        <Info className="w-3.5 h-3.5" aria-hidden="true" />
                        {isExpanded
                          ? lang === 'ar'
                            ? 'إخفاء التفاصيل'
                            : 'Masquer les détails'
                          : lang === 'ar'
                          ? 'التفاصيل'
                          : 'Détails'}
                      </button>

                      <a
                        href={buildDirectionsUrl(store)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#122B5C] transition-colors"
                      >
                        <Navigation className="w-3.5 h-3.5 text-[#E1007A]" aria-hidden="true" />
                        {lang === 'ar' ? 'الاتجاهات' : 'Itinéraire'}
                      </a>
                    </div>

                    {isExpanded && (
                      <div className="mt-2 pt-3 border-t border-slate-100 bg-[#FAFBFC] rounded-xl p-3.5 text-xs text-slate-600 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#122B5C]">
                            {lang === 'ar' ? 'الشبكة الرسمية:' : 'Réseau officiel :'}
                          </span>
                          <span>ISD — Intermousse Solemar Distribution</span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#122B5C]">
                            {lang === 'ar' ? 'الخدمات:' : 'Services :'}
                          </span>
                          <span>
                            {lang === 'ar'
                              ? 'استشارة طبية، مقاسات خاصة وتوصيل مجاني'
                              : 'Conseil literie, sur-mesure & livraison gratuite'}
                          </span>
                        </div>
                        {resolved?.formattedAddress && (
                          <p className="text-[11px] text-slate-500 pt-1">
                            Google Maps : {resolved.formattedAddress}
                          </p>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Interactive Google Map */}
        <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-3">
          <StoreMapCanvas
            lang={lang}
            filteredStores={filteredStores}
            selectedStore={selectedStore}
            selectedWilaya={selectedWilaya}
            coordsMap={coordsMap}
            resolvingId={resolvingId}
            activeMarker={activeMarker}
            infoWindowOpen={infoWindowOpen}
            onSelectFromMap={handleSelectFromMap}
            onCloseInfoWindow={() => setInfoWindowOpen(false)}
          />
          <p className="text-xs text-slate-500 flex items-center justify-between gap-2 px-1">
            <span>
              {lang === 'ar'
                ? 'انقر على أي متجر أو علامة على الخريطة لعرض التفاصيل والاتجاهات.'
                : 'Cliquez sur un magasin ou sur un marqueur pour afficher les coordonnées et l’itinéraire.'}
            </span>
            <span className="tabular-nums font-medium text-slate-600">
              {lang === 'ar' ? '12 ولاية مغطاة' : '12 wilayas couvertes'}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export const StoresPage: React.FC<StoresPageProps> = ({ lang, onNavigate }) => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  return (
    <div className="bg-[#FAFBFC]">
      {/* Page Hero Banner matching SOLEMAR editorial palette */}
      <section className="bg-[#122B5C] text-white py-14 sm:py-18">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-4">
          <p className="text-xs font-bold tracking-[0.22em] text-[#F9A8C9]">
            {lang === 'ar'
              ? 'شبكة التوزيع الوطنية · 20 نقطة بيع في تونس'
              : 'RÉSEAU ISD · 20 POINTS DE VENTE EN TUNISIE'}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            {lang === 'ar' ? 'نقاط البيع – مغازات SOLEMAR' : 'Point de vente – Nos magasins'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            {lang === 'ar'
              ? 'اكتشف أقرب مغازة لسوليمار في ولايتك من الشمال إلى الجنوب، واستفد من نصائح خبرائنا والتوصيل المجاني.'
              : 'Retrouvez nos 20 espaces conseils et points de vente officiels du Nord au Sud de la Tunisie. Recherchez votre magasin par wilaya et affichez son emplacement exact.'}
          </p>
        </div>
      </section>

      {apiKey ? (
        <APIProvider
          apiKey={apiKey}
          libraries={['places', 'marker']}
          language={lang === 'ar' ? 'ar' : 'fr'}
          region="TN"
        >
          <LocatorOrchestrator lang={lang} onNavigate={onNavigate} />
        </APIProvider>
      ) : (
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-sm text-amber-900">
            {lang === 'ar'
              ? 'مفتاح خرائط جوجل غير مهيأ حالياً لعرض الخريطة التفاعلية.'
              : 'La clé Google Maps Platform (VITE_GOOGLE_MAPS_API_KEY) n’est pas configurée pour afficher la carte interactive.'}
          </div>
        </div>
      )}
    </div>
  );
};
