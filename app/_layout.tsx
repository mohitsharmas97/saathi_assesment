import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" backgroundColor="#FFF9F1" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#FFF9F1" } }} />
    </>
  );
}
