import { View, Text, Button } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "Lobby">;

export default function LobbyScreen({ navigation }: Props) {
  return (
    <View>
      <Text>Lobby</Text>
      <Button title="Start Game" onPress={() => navigation.navigate("Game")} />
    </View>
  );
}
