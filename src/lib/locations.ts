export type UserLocation = {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
  };
};

// This is now only used for context in the AI prompt, not for user selection.
export const campusLocations = [
    { name: 'Main Library', location: { lat: 40.7128, lng: -74.0060 } },
    { name: 'Student Union', location: { lat: 40.7145, lng: -74.0080 } },
    { name: 'Central Quad', location: { lat: 40.7110, lng: -74.0050 } },
    { name: 'Recreation Center', location: { lat: 40.7160, lng: -74.0100 } },
    { name: 'North Dorms', location: { lat: 40.7180, lng: -74.0070 } },
    { name: 'Engineering Building', location: { lat: 40.7135, lng: -74.0045 } },
    { name: 'Business School', location: { lat: 40.7100, lng: -74.0085 } },
    { name: 'Art & Sciences Hall', location: { lat: 40.7150, lng: -74.0065 } },
    { name: 'Campus Coffee Shop', location: { lat: 40.7120, lng: -74.0070 } },
    { name: 'Alumni Courtyard', location: { lat: 40.7200, lng: -74.0090 } },
    { name: 'Technology Center', location: { lat: 40.7095, lng: -74.0030 } }
];
