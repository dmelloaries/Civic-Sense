import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack>
      {/* Hide header for onboarding */}
      <Stack.Screen
        name="onboarding"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="login"
        options={{
          headerShown: false,
          title: "Login",
        }}
      />

      <Stack.Screen
        name="signup"
        options={{
          headerShown: false,
          title: "signup",
        }}
      />
    </Stack>
  );
}
