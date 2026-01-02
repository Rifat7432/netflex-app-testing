import { Text, View } from "react-native";
import {PlayCircle } from 'lucide-react-native';

export default function NewHotScreen() {
  return (
    <View className="flex-1 bg-black items-center justify-center">
      <PlayCircle size={48} color="white" />
      <Text className="text-white text-xl mt-4">New & Hot</Text>
    </View>
  );
}