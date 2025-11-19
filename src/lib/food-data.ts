'use server';

import path from 'path';
import fs from 'fs/promises';

export type FoodEvent = {
  id: string;
  message: string;
  locationName: string;
  location: {
    lat: number;
    lng: number;
  };
  foodType: 'pizza' | 'donuts' | 'tacos' | 'coffee' | 'general';
  timestamp: string;
  distance?: number;
};

// Use a JSON file as a simple database.
const DB_PATH = path.resolve(process.cwd(), 'src', 'lib', 'food-events.json');

// Ensure the file exists
async function ensureDbFile() {
    try {
        await fs.access(DB_PATH);
    } catch (e) {
        await fs.writeFile(DB_PATH, JSON.stringify([]));
    }
}

export async function getFoodEvents(): Promise<FoodEvent[]> {
  await ensureDbFile();
  const data = await fs.readFile(DB_PATH, 'utf-8');
  return JSON.parse(data);
}

export async function addFoodEvent(event: Omit<FoodEvent, 'id' | 'timestamp'>) {
    const events = await getFoodEvents();
    const newEvent: FoodEvent = {
        ...event,
        id: `evt${Date.now()}`,
        timestamp: new Date().toISOString(),
    }
    events.unshift(newEvent);
    await fs.writeFile(DB_PATH, JSON.stringify(events, null, 2));
    return newEvent;
}
