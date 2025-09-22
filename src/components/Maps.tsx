import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, GeoJSON, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { base64 } from "../utils";

// Sample GeoJSON data for Indore (you need to replace this with actual data)
const indoreGeoJson = {
  type: "FeatureCollection" as const,
  features: [
    {
      type: "Feature" as const,
      properties: {},
      geometry: {
        type: "Polygon" as const,
        coordinates: [
          [
            [75.8577, 22.7245],
            [75.8578, 22.7245],
            [75.8578, 22.7246],
            [75.8577, 22.7246],
            [75.8577, 22.7245],
          ],
        ],
      },
    },
  ],
};

// Sample truck coordinates in Indore (you need to replace this with actual data)
const truckCoordinates = [
  [22.71773270180219, 75.85425794741923],
  [22.7248682627334, 75.86084125961223],
  [22.714221480164184, 75.86184541724707],
  [22.717089216987006, 75.86385500010574],
  [22.712989226391915, 75.86248401989943],
  [22.717268510170523, 75.84957399010513],
  [22.71318351605031, 75.86014312530152],
  [22.716097841889912, 75.85305421685018],
  [22.72859476422465, 75.85235488394069],
  [22.713650836871818, 75.86418603348667],
  [22.72246249261896, 75.86475717328013],
  [22.714034872216352, 75.84933543940187],
  [22.71113943824701, 75.86495623370338],
  [22.72177258727018, 75.85971897321441],
  [22.713686378507393, 75.85206507657644],
  [22.713944726768368, 75.86631881796053],
  [22.713168189141946, 75.86747847666055],
  [22.711701608899688, 75.85873394533387],
  [22.725732334323872, 75.85747295137463],
  [22.714441642091572, 75.85437792206899],
];

// Sample street photos (you can replace these with actual street photos)
const streetPhotos = [
  "https://picsum.photos/200/200?random=1",
  "https://picsum.photos/200/200?random=2",
];

// Modal component for street card


// Custom truck icon
const easterEggIcon = new L.Icon({
  iconUrl: base64,
  iconSize: [32, 36], // Very subtle height difference
  iconAnchor: [16, 18], // Center horizontally, bottom vertically
  popupAnchor: [0, -18], // Adjust popup position
});

export default function IndoreMap() {
  const navigate = useNavigate();

  const handleGoToStreet = (artPlaceIndex: number) => {
    navigate(`/arview/${artPlaceIndex + 1}`);
  };
  const position: [number, number] = [22.7196, 75.8577]; // Center of Indore
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedArtPlace, setSelectedArtPlace] = useState(0);

  const handleMarkerClick = (index: number) => {
    setSelectedArtPlace(index);
    setIsModalOpen(true);
  };

  return (
    <>
      <div style={{ height: "100vh", width: "100%" }}>
        <MapContainer
          center={position}
          zoom={16}
          scrollWheelZoom={false}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={position}>
            <Popup>MY LOCATION</Popup>
          </Marker>
          <GeoJSON data={indoreGeoJson} style={{ color: "red", weight: 2 }} />
          {truckCoordinates.map((coords, index) => (
            <Marker
              key={index}
              position={coords as [number, number]}
              icon={easterEggIcon}
              eventHandlers={{
                click: () => handleMarkerClick(index),
              }}
            >
              <Popup>
                <div className="text-center">
                  <div className="flex gap-2 justify-center">
                    {streetPhotos.slice(0, 2).map((photo, index) => (
                      <div
                        key={index}
                        className="w-[100px] h-[100px] bg-gray-100 rounded-lg overflow-hidden shadow-sm border"
                      >
                        <img
                          src={photo}
                          alt={`Street preview ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <p className="font-semibold">Art place {index + 1}</p>
                  <button
                    onClick={() => handleGoToStreet(index)}
                    style={{
                      marginTop: '8px',
                      width: '100%',
                      backgroundColor: '#2563eb',
                      color: 'white',
                      padding: '4px 12px',
                      borderRadius: '4px',
                      fontSize: '14px',
                      border: 'none',
                      cursor: 'pointer'
                    }}
                    onMouseOver={(e) => (e.target as HTMLElement).style.backgroundColor = '#1d4ed8'}
                    onMouseOut={(e) => (e.target as HTMLElement).style.backgroundColor = '#2563eb'}
                  >
                    Go to Street
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Street Modal */}
    </>
  );
}
