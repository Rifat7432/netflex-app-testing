import { Text, View } from "react-native";
import {Download} from 'lucide-react-native';

export default function DownloadsScreen() {
  return (
    <View className="flex-1 bg-black items-center justify-center">
      <Download size={48} color="white" />
      <Text className="text-white text-xl mt-4">Downloads</Text>
    </View>
  );
}