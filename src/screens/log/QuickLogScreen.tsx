import React, { useEffect } from 'react';
import { View } from 'react-native';

export function QuickLogScreen({ navigation }: any) {
  useEffect(() => {
    // Navigate immediately to CategorySelector when Log tab is pressed
    const unsubscribe = navigation.addListener('focus', () => {
      navigation.navigate('CategorySelector');
    });
    return unsubscribe;
  }, [navigation]);

  return <View style={{ flex: 1, backgroundColor: '#F9FAFB' }} />;
}
