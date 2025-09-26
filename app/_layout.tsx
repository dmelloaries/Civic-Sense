import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { SplashScreen, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { AuthProvider, useAuth } from "../context/AuthProvider";

SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  anchor: "(tabs)",
};

function AuthStack() {
  const { session } = useAuth();

  return (
    <Stack
      screenOptions={{
        headerShown: false, // This hides header for ALL screens by default
      }}
    >
      {session ? (
        // User is authenticated - show main app
        <>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="modal"
            options={{
              presentation: "modal",
              title: "Modal",
              headerShown: true, // Show header only for modal if needed
            }}
          />
        </>
      ) : (
        // User is not authenticated - show auth screens
        <Stack.Screen name="(auth)" />
      )}
    </Stack>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    async function loadFonts() {
      try {
        await new Promise((resolve) => setTimeout(resolve, 3000));
      } catch (error) {
        console.warn(error);
      } finally {
        SplashScreen.hideAsync();
      }
    }

    loadFonts();
  }, []);

  return (
    <AuthProvider>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <AuthStack />
        <StatusBar style="auto" />
      </ThemeProvider>
    </AuthProvider>
  );
}
