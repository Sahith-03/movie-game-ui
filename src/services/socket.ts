import Constants from "expo-constants";
import { io, Socket } from "socket.io-client";
import { Platform } from "react-native";

// [NOTE] dynamically determine IP based on where the app is running
const getBaseUrl = () => {
  if (Platform.OS === "web") {
    return typeof window !== "undefined"
      ? `http://${window.location.hostname}:4000`
      : "http://localhost:4000";
  }

  // For Expo Go on physical device, hostUri contains the LAN IP of the bundler
  if (Constants.expoConfig?.hostUri) {
    const host = Constants.expoConfig.hostUri.split(":")[0];
    return `http://${host}:4000`;
  }

  // Fallback for Android Emulator
  return "http://10.0.2.2:4000";
};

const SERVER_URL = getBaseUrl();

console.log("🔗 Connecting to server at:", SERVER_URL);

export const socket: Socket = io(SERVER_URL, {
  transports: ["websocket"],
  autoConnect: false,
});

