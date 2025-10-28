import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import 'react-native-reanimated';

// use relative path to hooks since project root structure places `hooks/` next to `app/`
import { useColorScheme } from '../hooks/use-color-scheme';


export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="/" options={{ headerShown: false }} />
      </Stack>
      {/* <StatusBar style="auto" hidden/> */}
    </ThemeProvider>
  );
}
