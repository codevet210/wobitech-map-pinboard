import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { PinStoreState, Pin, NominatimResponse } from "../types";

// Reverse geocoding function using Nominatim
const reverseGeocode = async (lat: number, lng: number): Promise<string> => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
      {
        headers: {
          "User-Agent": "MapPinboard/1.0",
        },
      }
    );
    const data: NominatimResponse = await response.json();
    return data.display_name || "Address not found";
  } catch (error) {
    console.error("Error fetching address:", error);
    return "Unable to fetch address";
  }
};

export const usePinStore = create<PinStoreState>()(
  persist(
    (set, get) => ({
      pins: [],
      nextId: 1,
      isLoading: false,

      // Add a new pin
      addPin: async (lat: number, lng: number) => {
        const { nextId } = get();
        const newPin: Pin = {
          id: nextId,
          lat,
          lng,
          address: null,
          createdAt: new Date().toISOString(),
        };

        // Add pin immediately
        set((state) => ({
          pins: [...state.pins, newPin],
          nextId: nextId + 1,
        }));

        // Fetch address asynchronously
        const address = await reverseGeocode(lat, lng);

        // Update the pin with the address
        set((state) => ({
          pins: state.pins.map((pin) =>
            pin.id === newPin.id ? { ...pin, address } : pin
          ),
        }));
      },

      // Update pin position (for dragging)
      updatePinPosition: async (id: number, lat: number, lng: number) => {
        // Update position immediately
        set((state) => ({
          pins: state.pins.map((pin) =>
            pin.id === id ? { ...pin, lat, lng, address: null } : pin
          ),
        }));

        // Fetch new address
        const address = await reverseGeocode(lat, lng);

        // Update with new address
        set((state) => ({
          pins: state.pins.map((pin) =>
            pin.id === id ? { ...pin, address } : pin
          ),
        }));
      },

      // Delete a pin
      deletePin: (id: number) => {
        set((state) => ({
          pins: state.pins.filter((pin) => pin.id !== id),
        }));
      },

      // Clear all pins
      clearAllPins: () => {
        set({ pins: [], nextId: 1 });
      },

      // Get pin by id
      getPinById: (id: number): Pin | undefined => {
        return get().pins.find((pin) => pin.id === id);
      },
    }),
    {
      name: "pin-storage", // localStorage key
      storage: createJSONStorage(() => localStorage),
    }
  )
);
