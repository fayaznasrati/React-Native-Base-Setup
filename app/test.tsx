import { View, Text } from 'react-native';

export default function TestNativeWind() {
  return (
    <View className="flex-1 justify-center items-center bg-red-500">
      <Text className="text-white text-3xl font-bold">
        If this is red with white text, NativeWind works!
      </Text>
      <View className="mt-4 p-4 bg-blue-500 rounded-lg">
        <Text className="text-yellow-300">
          This should be blue with yellow text
        </Text>
      </View>
    </View>
  );
}