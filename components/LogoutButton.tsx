import { supabase } from "@/utils/supabase";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Alert, Pressable, Text } from "react-native";

export const LogoutButton = () => {
  const handleLogout = async () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          try {
            const { error } = await supabase.auth.signOut();
            if (error) {
              Alert.alert("Error", error.message);
            } else {
              // Successfully logged out - AuthProvider will handle redirect
              router.replace("/(auth)/login");
            }
          } catch (error) {
            Alert.alert("Error", "Failed to logout");
          }
        },
      },
    ]);
  };

  return (
    <Pressable
      onPress={handleLogout}
      style={{ marginRight: 15, flexDirection: "row", alignSelf: "flex-end" }}
    >
      <Text
        style={{
          fontSize: 16,
          fontWeight: "600",
          color: "red",
          marginRight: 8,
        }}
      >
        Logout
      </Text>
      <MaterialCommunityIcons name="logout" size={24} color="red" />
    </Pressable>
  );
};
