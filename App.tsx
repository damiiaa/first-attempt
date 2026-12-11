import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { ColorSchemeProvider } from '@/hooks/useColorScheme';

export default function App() {
  return (
    <ColorSchemeProvider>
      <View style={styles.container}>
        <StatusBar style="auto" />
      </View>
    </ColorSchemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
});
