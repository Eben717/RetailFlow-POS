import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';
// import { supabase } from '../../services/supabase'; // Will use once URL is set

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    // Simulating login for now
    setTimeout(() => {
      setLoading(false);
      router.replace('/(tabs)');
    }, 1000);
  };

  return (
    <View className="flex-1 justify-center px-8 bg-slate-50">
      <View className="items-center mb-10">
        <Text className="text-4xl font-extrabold text-blue-900 tracking-tight">RetailFlow</Text>
        <Text className="text-lg text-slate-500 mt-2 font-medium">Xplore Company Limited POS</Text>
      </View>

      <View className="space-y-4">
        <TextInput
          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-4 text-base shadow-sm focus:border-blue-500"
          placeholder="Employee Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-4 text-base shadow-sm mt-3 focus:border-blue-500"
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        
        <TouchableOpacity 
          className="w-full bg-blue-600 rounded-xl py-4 mt-6 items-center shadow-md active:bg-blue-700"
          onPress={handleLogin}
          disabled={loading}
        >
          <Text className="text-white text-lg font-bold">{loading ? 'Authenticating...' : 'Secure Login'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
