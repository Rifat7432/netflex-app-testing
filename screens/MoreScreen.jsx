import { Text, View } from "react-native";
import { Menu} from 'lucide-react-native';

export default function MoreScreen() {
  return (
    <View className="flex-1 bg-black items-center justify-center">
      <Menu size={48} color="white" />
      <Text className="text-white text-xl mt-4">More</Text>
    </View>
  );
}
