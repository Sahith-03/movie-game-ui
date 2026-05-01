import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import CreateRoomScreen from "../screens/CreateRoomScreen";
import LobbyScreen from "../screens/LobbyScreen";
import GameScreen from "../screens/GameScreen";
import ResultScreen from "../screens/ResultScreen";

export type RootStackParamList = {
  Home: undefined;
  CreateRoom: undefined;
  Lobby: { roomName?: string };
  Game: undefined;
  Result: { score?: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Home' }}
      />
      <Stack.Screen
        name="CreateRoom"
        component={CreateRoomScreen}
        options={{ title: 'Create Room' }}
      />
      <Stack.Screen
        name="Lobby"
        component={LobbyScreen}
        options={{ title: 'Lobby' }}
      />
      <Stack.Screen
        name="Game"
        component={GameScreen}
        options={{ title: 'Game' }}
      />
      <Stack.Screen
        name="Result"
        component={ResultScreen}
        options={{ title: 'Results', headerLeft: () => null }}
      />
    </Stack.Navigator>
  );
}
