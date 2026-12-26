import * as Device from 'expo-device';
import { View, Text, StyleSheet, ScrollView, } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView>
      <View></View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
});
