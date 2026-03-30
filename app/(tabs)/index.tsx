import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useCartStore } from '../../store/cartStore';

export default function FinancialScreen() {
  const addItem = useCartStore(state => state.addItem);
  const services = [
    { id: 'f1', title: 'Loan Processing Fee', price: 50.00 },
    { id: 'f2', title: 'Investment Consultation', price: 150.00 },
    { id: 'f3', title: 'Fund Transfer (Intl)', price: 25.00 },
    { id: 'f4', title: 'Account Deposit', price: 100.00 },
  ];

  return (
    <ScrollView className="flex-1 bg-slate-50 p-4">
      <Text className="text-2xl font-bold text-slate-800 mb-6">Financial POS</Text>
      
      <View className="flex-row flex-wrap justify-between">
        {services.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            className="w-[48%] bg-white p-4 rounded-xl shadow-sm border border-slate-100 mb-4 active:bg-blue-50"
            onPress={() => addItem({ id: item.id, name: item.title, price: item.price, quantity: 1 })}
          >
            <View className="h-12 w-12 bg-blue-100 rounded-full items-center justify-center mb-4">
              <Text className="text-blue-600 font-bold text-lg">$</Text>
            </View>
            <Text className="font-semibold text-slate-700 mb-1">{item.title}</Text>
            <Text className="text-blue-600 font-bold">${item.price.toFixed(2)}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}
