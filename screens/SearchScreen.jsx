import { Text, View } from "react-native";
import {  Search } from 'lucide-react-native';



export default function SearchScreen() {
  return (
    <View className="flex-1 bg-black items-center justify-center">
      <Search size={48} color="white" />
      <Text className="text-white text-xl mt-4">Search</Text>
    </View>
  );
}