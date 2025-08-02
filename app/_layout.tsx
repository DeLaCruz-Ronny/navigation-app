import "./global.css";
import React, { useEffect } from "react";
import { Slot, SplashScreen, Stack } from "expo-router";
import { useFonts } from "expo-font";
import { StatusBar } from "react-native";

SplashScreen.preventAutoHideAsync();

const RootLayout = () => {
  const [fontLoades, error] = useFonts({
    "WorkSans-Black": require("../assets/fonts/WorkSans-Black.ttf"),
    "WorkSans-Light": require("../assets/fonts/WorkSans-Light.ttf"),
    "WorkSans-Medium": require("../assets/fonts/WorkSans-Medium.ttf"),
  });

  useEffect(() => {
    if (error) throw error;
    if (fontLoades) SplashScreen.hideAsync();
  }, [fontLoades, error]);

  if (!fontLoades && !error) return null;

  return (
    <>
      <Slot /> 

      {/*Este se agrega para colocar los colores del status bar*/}
      <StatusBar /> 
    </>
  );
};

export default RootLayout;
