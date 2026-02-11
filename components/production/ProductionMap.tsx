"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default marker icons in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Custom marker icons
const createCustomIcon = (color: string, isActive: boolean) => {
  return L.divIcon({
    className: "custom-marker",
    html: `
      <div style="position: relative;">
        <div style="
          width: ${isActive ? '48px' : '40px'};
          height: ${isActive ? '48px' : '40px'};
          background: #1a1a1a;
          border: ${isActive ? '2px' : '1px'} solid ${color};
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0,0,0,0.5);
          transition: all 0.3s;
          ${isActive ? 'animation: pulse 2s infinite;' : ''}
        ">
          <span style="color: ${color}; font-size: 20px;" class="material-symbols-outlined">location_on</span>
        </div>
        ${isActive ? '<div style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; border-radius: 50%; background: ' + color + '; opacity: 0.3; animation: ping 1s infinite;"></div>' : ''}
      </div>
    `,
    iconSize: [isActive ? 48 : 40, isActive ? 48 : 40],
    iconAnchor: [isActive ? 24 : 20, isActive ? 48 : 40],
  });
};

interface Producer {
  id: string;
  name: string;
  type: string;
  position: [number, number];
  category: string;
  distance: string;
  description: string;
  image: string;
}

const producers: Producer[] = [
  {
    id: "ferme-de-bray",
    name: "Ferme de Bray",
    type: "cheese",
    position: [49.73, 1.45],
    category: "Fromages AOP",
    distance: "28km",
    description: "Depuis 4 générations, la famille Dubois affine le Cœur de Neufchâtel avec passion.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfCqRjVwckodImQsYkiOLDAqNsWDT0Wjweawk76qCzeIaGN7569UOBjpLwbw8Bkz32uQkaZqVUT8Lo-LZWohFK2CKlt8Aikzv3IZT2sKW27sJHK8DmD32adSSXNSkmeKRFMsrcoClN8-5JFwqtln_IAarUU3jR7gqECELizl29c62VC_wKhPrnDouUH7t-Rcf1t1TEIzsF_K8zWmSVTyK2a6ajkLnV-rvoB1xAaXNPb8z5HFl9JDSf7c3gzaA90-5O50FzZ2UUIxU"
  },
  {
    id: "pecheurs",
    name: "Pêcheurs de Fécamp",
    type: "fish",
    position: [49.76, 0.37],
    category: "Poissons frais",
    distance: "65km",
    description: "Pêche quotidienne en Manche, poissons de ligne et fruits de mer d'exception.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDy0LEY_fJCc-I3lMcXAOzUewvc2V5PVl9c8aAZ4EadJ04zSePIjAczui62eUxCrvRbLEo_Gxyo3e4LMR7rLlKWoBvusEVlq_q6zzxQCt7VcacDpPOvdlwpAn709PTjwz57dp26zrvaFg9VuW9nRUZq4HXzjHEbmTt46a_8ns7hvEUEm5UZxn9eiByoy_rP62otWWYfd401TAysmOHeWRkLVODB-CQCxp7TB-UT8wkG7Kh7GFM2WNuQUjiEUa7-I0BuRRs_es0r5JE"
  },
  {
    id: "maraicher",
    name: "Maraîcher de la Vallée",
    type: "vegetables",
    position: [49.40, 1.05],
    category: "Légumes bio",
    distance: "15km",
    description: "Culture biologique de légumes de saison dans la vallée de la Seine.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCiYZUTTh1F3FkxNcgpVwl2pN6FAr6LSlEQobgaXkic0pCLkAeZKJefCc6qnu8cihyzkkb9lQfcbsu2PsFZ2EzDAS3vRdkQP-ccsUGS4IXGg6g1Mtxfj5WtZMqbCNEE0nIL-khyzIUnzcoloqMg6M-tTYhU2U1_VSVISvadVu8uw46H9bIQ_tcUGMPNaXYFUXmQbUs4so8iAjPrjw6pWeHbpLamVQ_XNzURXWjvidLyVkHN0LPsoIYwO-HSHgTjY7RCX7iAuwzkHxM"
  },
  {
    id: "vergers",
    name: "Vergers de Normandie",
    type: "vegetables",
    position: [49.50, 1.20],
    category: "Fruits & Légumes",
    distance: "22km",
    description: "Pommes, poires et fruits à noyaux cultivés en agriculture raisonnée.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCiYZUTTh1F3FkxNcgpVwl2pN6FAr6LSlEQobgaXkic0pCLkAeZKJefCc6qnu8cihyzkkb9lQfcbsu2PsFZ2EzDAS3vRdkQP-ccsUGS4IXGg6g1Mtxfj5WtZMqbCNEE0nIL-khyzIUnzcoloqMg6M-tTYhU2U1_VSVISvadVu8uw46H9bIQ_tcUGMPNaXYFUXmQbUs4so8iAjPrjw6pWeHbpLamVQ_XNzURXWjvidLyVkHN0LPsoIYwO-HSHgTjY7RCX7iAuwzkHxM"
  },
];

// Restaurant location
const restaurantPosition: [number, number] = [49.4432, 1.0993]; // 28 Rue des Bons Enfants, Rouen

function MapController({ activeProducer }: { activeProducer: string | null }) {
  const map = useMap();

  useEffect(() => {
    if (activeProducer) {
      const producer = producers.find(p => p.id === activeProducer);
      if (producer) {
        map.flyTo(producer.position, 11, { duration: 1.5 });
      }
    } else {
      map.flyTo([49.50, 1.10], 9, { duration: 1.5 });
    }
  }, [activeProducer, map]);

  return null;
}

export function ProductionMap({
  activeProducer,
  onSelectProducer,
  activeFilter,
}: {
  activeProducer: string | null;
  onSelectProducer: (id: string) => void;
  activeFilter: string;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full bg-[#221810] rounded-2xl flex items-center justify-center">
        <div className="text-white/50">Chargement de la carte...</div>
      </div>
    );
  }

  const filteredProducers = activeFilter === "all" 
    ? producers 
    : producers.filter(p => p.type === activeFilter);

  return (
    <div className="w-full h-full relative rounded-2xl overflow-hidden">
      <style jsx global>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes ping {
          0% { transform: scale(1); opacity: 0.3; }
          100% { transform: scale(2); opacity: 0; }
        }
        .leaflet-container {
          background: #1a1a1a;
          font-family: inherit;
        }
        .leaflet-popup-content-wrapper {
          background: #1a1a1a;
          color: white;
          border: 1px solid #392f28;
          border-radius: 12px;
          padding: 0;
        }
        .leaflet-popup-tip {
          background: #1a1a1a;
          border: 1px solid #392f28;
        }
        .custom-marker {
          background: transparent;
          border: none;
        }
      `}</style>
      
      <MapContainer
        center={[49.50, 1.10]}
        zoom={9}
        style={{ height: "100%", width: "100%" }}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        
        <MapController activeProducer={activeProducer} />

        {/* Restaurant Marker */}
        <Marker
          position={restaurantPosition}
          icon={L.divIcon({
            className: "custom-marker",
            html: `
              <div style="
                width: 40px;
                height: 40px;
                background: #d46211;
                border: 2px solid white;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 4px 12px rgba(212,98,17,0.6);
              ">
                <span style="color: white; font-size: 20px;" class="material-symbols-outlined">restaurant</span>
              </div>
            `,
            iconSize: [40, 40],
            iconAnchor: [20, 40],
          })}
        >
          <Popup>
            <div className="p-3">
              <h3 className="text-primary font-bold mb-1">Le mojo</h3>
              <p className="text-xs text-gray-400">28 Rue des Bons Enfants</p>
            </div>
          </Popup>
        </Marker>

        {/* Producer Markers */}
        {filteredProducers.map((producer) => (
          <Marker
            key={producer.id}
            position={producer.position}
            icon={createCustomIcon("#d46211", activeProducer === producer.id)}
            eventHandlers={{
              click: () => onSelectProducer(producer.id),
            }}
          >
            <Popup>
              <div className="p-3 min-w-[200px]">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded uppercase">
                    {producer.category}
                  </span>
                </div>
                <h3 className="text-white font-bold mb-1">{producer.name}</h3>
                <p className="text-xs text-gray-400 mb-2">{producer.distance} de Rouen</p>
                <p className="text-xs text-gray-300">{producer.description}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
