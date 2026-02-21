import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { useEffect, useContext, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthcontextProvider } from './src/store/auth-context';
import { AuthContext } from './src/store/auth-context';
import AppLoading from 'expo-app-loading';


function RootNavigator() {
  const [istryingLogin, setIstryingLogin] = useState(true);
  const authContext = useContext(AuthContext);
  useEffect(() => {
    async function fetchToken(){
    const storedToken = await AsyncStorage.getItem('token');
    if(storedToken){
      authContext.authenticate(storedToken);
    }

    setIstryingLogin(false);
  }
    fetchToken();
  }, []);

  if(istryingLogin){
    return <AppLoading />;
  }
}

export default function App() {
  return (
    <>
    <StatusBar style="dark" />
      <AuthcontextProvider>
        <AppNavigator />
      </AuthcontextProvider>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
