import { Stack } from "expo-router";
import { Text, View } from "react-native";

// TODO: placeholder so Home can link here; build this screen next.
export default function Placeholder() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Stack.Screen options={{ title: "My Products" }} />
      <Text>My Products: coming soon</Text>
    </View>
  );
}
