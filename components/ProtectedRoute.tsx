// components/ProtectedRoute.tsx
import { Redirect } from "expo-router";
import { PropsWithChildren } from "react";
import { useAuth } from "../context/AuthProvider";

export const ProtectedRoute = ({ children }: PropsWithChildren) => {
  const { session, isLoading } = useAuth();

  if (isLoading) {
    return null; // Or a loading spinner
  }

  if (!session) {
    return <Redirect href="/(auth)/login" />;
  }

  return <>{children}</>;
};
