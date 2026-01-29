import { ApiResponse, GeoLocation } from '../types';

const BASE_URL = 'https://api.aladhan.com/v1/timings';

export const fetchPrayerTimes = async (
  geo: GeoLocation,
  method: number = 2 // ISNA default
): Promise<ApiResponse> => {
  const date = new Date();
  const timestamp = Math.floor(date.getTime() / 1000);
  
  // Construct URL
  const url = `${BASE_URL}/${timestamp}?latitude=${geo.latitude}&longitude=${geo.longitude}&method=${method}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Error fetching prayer times: ${response.statusText}`);
    }
    const data: ApiResponse = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch prayer times:", error);
    throw error;
  }
};

export const getUserLocation = (): Promise<GeoLocation> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported by your browser"));
    } else {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        () => {
          // Default to Dhaka, Bangladesh if location fails or is denied
          resolve({
            latitude: 23.8103,
            longitude: 90.4125,
            city: "Dhaka (Default)"
          });
        }
      );
    }
  });
};
