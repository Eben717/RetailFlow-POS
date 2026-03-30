import { Redirect } from 'expo-router';

export default function Index() {
  // Sending user directly to the login flow to start the POS system
  return <Redirect href="/(auth)/login" />;
}
