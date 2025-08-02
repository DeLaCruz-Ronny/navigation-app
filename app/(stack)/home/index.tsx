import CustomButton from "@/components/shared/CustomButton";
import { Link, router } from "expo-router";
import React from "react";
import { SafeAreaView, View } from "react-native";

const HommeScreen = () => {
  return (
    <SafeAreaView>
      <View className=" px-10 mt-5">
        <CustomButton
          className="mb-2"
          color="primary"
          onPress={() => router.push("/productos")}
        >
          Productos
        </CustomButton>

        <CustomButton
          className="mb-2"
          color="secondary"
          onPress={() => router.push("/profile")}
        >
          Perfil
        </CustomButton>

        <CustomButton
          className="mb-2"
          color="tertiary"
          onPress={() => router.push("/settings")}
        >
          Ajustes
        </CustomButton>

        <Link href="/productos" asChild>
          <CustomButton variant="text-onli" className="mb-2" color="primary">
            Productos
          </CustomButton>
        </Link>

        {/* <Link className=" mb-5" href="/productos">
          Productos
        </Link>
        <Link className=" mb-5" href="/profile">
          Perfil
        </Link>
        <Link className=" mb-5" href="/settings">
          Ajustes
        </Link> */}
      </View>
    </SafeAreaView>
  );
};

export default HommeScreen;
