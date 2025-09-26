import { CameraMode } from "expo-camera";
import * as React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { ThemedText } from "./ThemedText";

interface BottomRowToolsProps {
  cameraMode: CameraMode;
  setCameraMode: React.Dispatch<React.SetStateAction<CameraMode>>;
}

export default function BottomRowTools({
  cameraMode,
  setCameraMode,
}: BottomRowToolsProps) {
  return (
    <View style={styles.bottomContainer}>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.button,
            cameraMode === "picture" && styles.activeButton,
          ]}
          onPress={() => setCameraMode("picture")}
        >
          <ThemedText
            style={[
              styles.buttonText,
              cameraMode === "picture" && styles.activeButtonText,
            ]}
          >
            Snap
          </ThemedText>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, cameraMode === "video" && styles.activeButton]}
          onPress={() => setCameraMode("video")}
        >
          <ThemedText
            style={[
              styles.buttonText,
              cameraMode === "video" && styles.activeButtonText,
            ]}
          >
            Video
          </ThemedText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomContainer: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: 20,
  },
  buttonContainer: {
    flexDirection: "row",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    borderRadius: 25,
    padding: 4,
    gap: 4,
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    minWidth: 70,
    alignItems: "center",
  },
  activeButton: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
  },
  buttonText: {
    color: "white",
    fontWeight: "400",
  },
  activeButtonText: {
    color: "black",
    fontWeight: "600",
  },
});
