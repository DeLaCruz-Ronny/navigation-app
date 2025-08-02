import { Link, Redirect } from "expo-router";
import { View, Text, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const App = () => {
  return <Redirect href="/(stack)/home" />;

  // return (
  //   <SafeAreaView>
  //     <View className=" mt-6 mx-2.5">
  //       <Text className=" text-3xl" style={{ fontFamily: "WorkSans-Black" }}>
  //         Hola Mundo
  //       </Text>
  //       <Text className=" text-2xl font-work-black text-primary">
  //         Hola Mundo
  //       </Text>
  //       <Text className=" text-xl font-work-medium">Hola Mundo</Text>
  //       <Text className=" text-xl font-work-light">Hola Mundo</Text>

  //       <Link href='/productos/index'>
  //         Productos
  //       </Link>

  //     </View>
  //   </SafeAreaView>
  // );
};

export default App;
