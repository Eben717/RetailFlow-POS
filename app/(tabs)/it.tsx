import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useCartStore } from '../../store/cartStore';

export default function ITServicesScreen() {
  const addItem = useCartStore(state => state.addItem);
  const services = [
    { id: 'it1', title: 'Hardware Repair', price: 80.00 },
    { id: 'it2', title: 'Software Install', price: 40.00 },
    { id: 'it3', title: 'Network Setup', price: 200.00 },
    { id: 'it4', title: 'IT Consultation', price: 120.00 },
  ];

  return (
    <ScrollView className="flex-1 bg-slate-50 p-4">
      <Text className="text-2xl font-bold text-slate-800 mb-6">IT Services POS</Text>
      
      <View className="flex-row flex-wrap justify-between">
        {services.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            className="w-[48%] bg-white p-4 rounded-xl shadow-sm border border-slate-100 mb-4 active:bg-purple-50"
            onPress={() => addItem({ id: item.id, name: item.title, price: item.price, quantity: 1 })}
          >
            <View className="h-12 w-12 bg-purple-100 rounded-full items-center justify-center mb-4">
              <Text className="text-purple-600 font-bold text-lg">💡</Text>
            </View>
            <Text className="font-semibold text-slate-700 mb-1">{item.title}</Text>
            <Text className="text-purple-600 font-bold">${item.price.toFixed(2)}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}
