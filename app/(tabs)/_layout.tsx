import { Tabs, router } from 'expo-router';
import { TouchableOpacity, Text } from 'react-native';
import { useCartStore } from '../../store/cartStore';

function CartButton() {
  const items = useCartStore(state => state.items);
  const totalItems = items.reduce((acc, curr) => acc + curr.quantity, 0);
  
  return (
    <TouchableOpacity onPress={() => router.push('/modal')} className="mr-4 bg-blue-100 px-4 py-2 rounded-full flex-row items-center gap-2">
      <Text className="text-lg">🛒</Text>
      {totalItems > 0 && <Text className="font-bold text-blue-700 text-lg">{totalItems}</Text>}
    </TouchableOpacity>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#2563EB',
        headerShown: true,
        headerRight: () => <CartButton />,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Financial',
          tabBarIcon: () => null, // Placeholder
        }}
      />
      <Tabs.Screen
        name="it"
        options={{
          title: 'IT Services',
          tabBarIcon: () => null,
        }}
      />
      <Tabs.Screen
        name="transport"
        options={{
          title: 'Transport',
          tabBarIcon: () => null,
        }}
      />
      <Tabs.Screen
        name="real-estate"
        options={{
          title: 'Real Estate',
          tabBarIcon: () => null,
        }}
      />
    </Tabs>
  );
}
