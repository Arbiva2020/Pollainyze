import React, { useEffect } from 'react';
import {View, Text, StyleSheet, ActivityIndicator, Image} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

function SplashScreen({ navigation }) {
  useEffect(() => {
    setTimeout(()=> {
      navigation.replace('Login');
    }, 2000);
  }, [navigation]);
  return (
    <View style={styles.container}>
      <Image style={styles.title} source={require('../../assets/Logo.png')}/>
      <Text style={styles.subtitle}>Smart Agriculture</Text>
      <ActivityIndicator 
        size="large" 
        color={COLORS.background} 
        style={styles.loader}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    width: 500,
    height: 500,
    resizeMode: 'contain',
    marginBottom: SIZES.sm,
  },
  subtitle: {
    fontSize: SIZES.h3,
    color: COLORS.background,
    opacity: 0.9,
  },
  loader: {
    marginTop: SIZES.xl,
  },
});

export default SplashScreen
