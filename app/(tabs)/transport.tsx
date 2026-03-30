import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useCartStore } from '../../store/cartStore';

export default function TransportScreen() {
  const addItem = useCartStore(state => state.addItem);
  const services = [
    { id: 't1', title: 'Intercity Ticket', price: 30.00 },
    { id: 't2', title: 'Freight Courier', price: 15.00 },
    { id: 't3', title: 'VIP Charter', price: 300.00 },
    { id: 't4', title: 'Airport Shuttle', price: 50.00 },
  ];

  return (
    <ScrollView className="flex-1 bg-slate-50 p-4">
      <Text className="text-2xl font-bold text-slate-800 mb-6">Transport POS</Text>
      
      <View className="flex-row flex-wrap justify-between">
        {services.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            className="w-[48%] bg-white p-4 rounded-xl shadow-sm border border-slate-100 mb-4 active:bg-green-50"
            onPress={() => addItem({ id: item.id, name: item.title, price: item.price, quantity: 1 })}
          >
            <View className="h-12 w-12 bg-green-100 rounded-full items-center justify-center mb-4">
              <Text className="text-green-600 font-bold text-lg">🚗</Text>
            </View>
            <Text className="font-semibold text-slate-700 mb-1">{item.title}</Text>
            <Text className="text-green-600 font-bold">${item.price.toFixed(2)}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}
