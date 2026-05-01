import { View, Text, Button } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "CreateRoom">;

export default function CreateRoomScreen({ navigation }: Props) {
  return (
    <View>
      <Text>Create Room</Text>
      <Button title="Create" onPress={() => navigation.navigate("Lobby", {})} />
    </View>
  );
}
