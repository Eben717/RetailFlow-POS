import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useCartStore } from '../store/cartStore';
import { router } from 'expo-router';

export default function CheckoutModal() {
  const { items, removeItem, clearCart, getTotal } = useCartStore();

  const handleCheckout = (method: string) => {
    if (items.length === 0) {
      Alert.alert('Error', 'Cart is empty');
      return;
    }
    Alert.alert('Processing', `Processing ${method} payment...`, [
      { text: 'Complete', onPress: () => {
        clearCart();
        router.back();
        Alert.alert('Success', 'Transaction completed successfully!');
      }}
    ]);
  };

  return (
    <View className="flex-1 bg-slate-50 p-4">
      <View className="flex-row justify-between items-center mb-6 mt-4 pb-4 border-b border-slate-200">
        <Text className="text-3xl font-bold text-slate-800">Current Cart</Text>
        <TouchableOpacity onPress={() => router.back()} className="bg-slate-200 p-2 rounded-full">
           <Text className="font-bold text-slate-600 px-2">Close</Text>
        </TouchableOpacity>
      </View>
      
      <ScrollView className="flex-1 mb-4">
        {items.length === 0 ? (
          <Text className="text-slate-500 text-center mt-10 text-lg">Your cart is empty.</Text>
        ) : (
          items.map(item => (
            <View key={item.id} className="flex-row justify-between items-center bg-white p-4 rounded-xl shadow-sm mb-3">
              <View>
                <Text className="font-bold text-slate-700 text-lg">{item.name}</Text>
                <Text className="text-slate-500">Qty: {item.quantity}</Text>
              </View>
              <View className="flex-row items-center gap-4">
                <Text className="font-bold text-blue-600 text-lg">${(item.price * item.quantity).toFixed(2)}</Text>
                <TouchableOpacity onPress={() => removeItem(item.id)} className="bg-red-100 px-3 py-1 rounded-full">
                  <Text className="text-red-500 font-bold text-lg">✕</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      <View className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 mb-8">
        <View className="flex-row justify-between mb-6 border-b border-slate-100 pb-4">
          <Text className="text-xl text-slate-600 font-semibold">Total Due:</Text>
          <Text className="text-3xl font-black text-slate-800">${getTotal().toFixed(2)}</Text>
        </View>

        <Text className="text-slate-500 mb-3 font-medium uppercase tracking-wider text-xs">Payment Method</Text>
        <View className="flex-row justify-between gap-2">
          <TouchableOpacity 
            className="flex-1 bg-blue-600 p-4 rounded-xl items-center shadow-sm active:bg-blue-700"
            onPress={() => handleCheckout('Debit Card')}
          >
            <Text className="text-white font-bold text-lg">Card</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            className="flex-1 bg-green-600 p-4 rounded-xl items-center shadow-sm active:bg-green-700"
            onPress={() => handleCheckout('USSD')}
          >
            <Text className="text-white font-bold text-lg">USSD</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            className="flex-1 bg-slate-800 p-4 rounded-xl items-center shadow-sm active:bg-slate-900"
            onPress={() => handleCheckout('Cash')}
          >
            <Text className="text-white font-bold text-lg">Cash</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
