import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1 items-center justify-center p-4">
        <Text className="text-4xl font-bold text-blue-600 mb-2">
          Welcome!
        </Text>
        <Text className="text-lg text-gray-600 text-center mb-8">
          Your app now has NativeWind support
        </Text>

        <View className="w-full max-w-sm space-y-4">
          <TouchableOpacity 
            className="bg-blue-500 py-3 px-6 rounded-lg active:bg-blue-600"
          >
            <Text className="text-white font-semibold text-center text-lg">
              Get Started
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            className="bg-gray-100 py-3 px-6 rounded-lg border border-gray-200 active:bg-gray-200"
          >
            <Text className="text-gray-700 font-medium text-center">
              Learn More
            </Text>
          </TouchableOpacity>
        </View>

        <View className="mt-12 p-6 bg-white rounded-2xl shadow-lg w-full max-w-sm">
          <Text className="text-xl font-bold text-gray-800 mb-2">
            NativeWind Features
          </Text>
          <View className="space-y-2">
            <View className="flex-row items-center">
              <View className="w-3 h-3 bg-green-500 rounded-full mr-3" />
              <Text className="text-gray-600">Tailwind CSS in React Native</Text>
            </View>
            <View className="flex-row items-center">
              <View className="w-3 h-3 bg-green-500 rounded-full mr-3" />
              <Text className="text-gray-600">Dark mode support</Text>
            </View>
            <View className="flex-row items-center">
              <View className="w-3 h-3 bg-green-500 rounded-full mr-3" />
              <Text className="text-gray-600">Responsive design</Text>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}