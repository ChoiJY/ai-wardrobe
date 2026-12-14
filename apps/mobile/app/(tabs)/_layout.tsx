import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { colors } from '@/src/ui/tokens';

const symbols: Record<string, string> = { index: '◫', discover: '⌕', stylist: '✳', profile: '○' };
const labels: Record<string, string> = { index: '옷장', discover: '발견', stylist: '스타일리스트', profile: '프로필' };
export default function TabLayout() {
  return <Tabs screenOptions={({ route }) => ({ headerShown: false, tabBarActiveTintColor: colors.ink, tabBarInactiveTintColor: colors.muted, tabBarStyle: { height: 84, paddingTop: 10, paddingBottom: 20, backgroundColor: colors.paper, borderTopColor: colors.line }, tabBarLabelStyle: { fontSize: 10, letterSpacing: 0.2 }, tabBarIcon: ({ focused }) => <Text style={{ fontSize: 20, color: focused ? colors.ink : colors.muted }}>{symbols[route.name]}</Text> })}>
    {Object.entries(labels).map(([name, title]) => <Tabs.Screen key={name} name={name} options={{ title }} />)}
  </Tabs>;
}
