// import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import * as Font from "expo-font";
// import { useRouter } from "expo-router";
// import * as SplashScreen from "expo-splash-screen";
// import { useEffect } from "react";

// SplashScreen.preventAutoHideAsync();

// const Page = () => {
//   const router = useRouter();

//   useEffect(() => {
//     const prepareApp = async () => {
//       try {
//         await Font.loadAsync({
//           ...MaterialCommunityIcons.font,
//         });

//         // Check if user has completed onboarding
//         const hasCompletedOnboarding = await AsyncStorage.getItem("hasOpened");

//         if (hasCompletedOnboarding === "true") {
//           // User has completed onboarding, go directly to login
//           router.replace("/(auth)/login");
//         } else {
//           // User needs to complete onboarding first
//           router.replace("/(auth)/onboarding");
//         }
//       } catch (e) {
//         console.warn("Error loading resources:", e);
//         // On error, default to onboarding
//         router.replace("/(auth)/onboarding");
//       } finally {
//         await SplashScreen.hideAsync();
//       }
//     };

//     prepareApp();
//   }, [router]);

//   return null;
// };

// export default Page;

import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Font from "expo-font";
import { useRouter } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { useAuth } from "../context/AuthProvider"; // Adjust import path as needed

SplashScreen.preventAutoHideAsync();

const Page = () => {
  const router = useRouter();
  const { session } = useAuth();

  useEffect(() => {
    const prepareApp = async () => {
      try {
        await Font.loadAsync({
          ...MaterialCommunityIcons.font,
        });

        // Check if user has completed onboarding
        const hasCompletedOnboarding = await AsyncStorage.getItem("hasOpened");

        if (session) {
          // User is authenticated, redirect to tabs
          router.replace("/(tabs)");
        } else if (hasCompletedOnboarding === "true") {
          // User has completed onboarding but not authenticated, go to login
          router.replace("/(auth)/login");
        } else {
          // User needs to complete onboarding first
          router.replace("/(auth)/onboarding");
        }
      } catch (e) {
        console.warn("Error loading resources:", e);
        // On error, default to onboarding
        router.replace("/(auth)/onboarding");
      } finally {
        await SplashScreen.hideAsync();
      }
    };

    prepareApp();
  }, [router, session]); // Add session to dependencies

  return null;
};

export default Page;
