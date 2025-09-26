import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="+html" options={{ title: "Banco" }} />
    </Stack>
  );
}