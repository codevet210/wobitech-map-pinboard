// Pin interface
export interface Pin {
  id: number;
  lat: number;
  lng: number;
  address: string | null;
  createdAt: string;
}

// LatLng interface for Leaflet
export interface LatLng {
  lat: number;
  lng: number;
}

// Nominatim API response type
export interface NominatimResponse {
  display_name?: string;
  address?: {
    road?: string;
    city?: string;
    state?: string;
    country?: string;
    postcode?: string;
  };
  lat?: string;
  lon?: string;
}

// Component Props
export interface MapProps {
  pins: Pin[];
  onAddPin: (latlng: LatLng) => void;
  onDragEnd: (id: number, lat: number, lng: number) => void;
  onDeletePin: (id: number) => void;
}

export interface PinListProps {
  pins: Pin[];
  onDeletePin: (id: number) => void;
}

export interface DraggableMarkerProps {
  pin: Pin;
  onDragEnd: (id: number, lat: number, lng: number) => void;
  onDelete: (id: number) => void;
}

// Zustand Store State
export interface PinStoreState {
  pins: Pin[];
  nextId: number;
  isLoading: boolean;
  addPin: (lat: number, lng: number) => Promise<void>;
  updatePinPosition: (id: number, lat: number, lng: number) => Promise<void>;
  deletePin: (id: number) => void;
  clearAllPins: () => void;
  getPinById: (id: number) => Pin | undefined;
}

