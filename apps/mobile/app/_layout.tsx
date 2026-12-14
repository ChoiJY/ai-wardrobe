import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { WardrobeProvider } from '@/src/data/WardrobeContext';

export default function RootLayout() {
  return <WardrobeProvider><StatusBar style="dark"/><Stack screenOptions={{ headerShown: false }} /></WardrobeProvider>;
}
