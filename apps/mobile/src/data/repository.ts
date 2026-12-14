import AsyncStorage from '@react-native-async-storage/async-storage';
import { initialOwned } from './seed';
import { FitFeedback, OwnedGarment } from './types';
const KEY = 'ai-wardrobe:owned:v1';
export const wardrobeRepository = {
  async load(): Promise<OwnedGarment[]> { const raw = await AsyncStorage.getItem(KEY); if (!raw) return initialOwned; try { return JSON.parse(raw) as OwnedGarment[]; } catch { return initialOwned; } },
  async save(items: OwnedGarment[]) { await AsyncStorage.setItem(KEY, JSON.stringify(items)); },
  async updateFeedback(id: string, feedback: FitFeedback) { const items = await this.load(); const next = items.map(item => item.id === id ? { ...item, feedback } : item); await this.save(next); return next; },
  async reset() { await AsyncStorage.removeItem(KEY); return initialOwned; }
};
