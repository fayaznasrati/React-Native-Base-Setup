import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1">
        <View className="p-4">
          <Text className="text-3xl font-bold text-gray-800 mb-6">
            Explore
          </Text>
          
          <View className="grid grid-cols-2 gap-4">
            <View className="bg-blue-100 p-4 rounded-xl">
              <Text className="text-blue-800 font-bold text-lg">Components</Text>
              <Text className="text-blue-600 mt-2">Buttons, Cards, Modals</Text>
            </View>
            
            <View className="bg-green-100 p-4 rounded-xl">
              <Text className="text-green-800 font-bold text-lg">Utilities</Text>
              <Text className="text-green-600 mt-2">Spacing, Colors, Typography</Text>
            </View>
            
            <View className="bg-purple-100 p-4 rounded-xl">
              <Text className="text-purple-800 font-bold text-lg">Layout</Text>
              <Text className="text-purple-600 mt-2">Flexbox, Grid, Positioning</Text>
            </View>
            
            <View className="bg-yellow-100 p-4 rounded-xl">
              <Text className="text-yellow-800 font-bold text-lg">Effects</Text>
              <Text className="text-yellow-600 mt-2">Shadows, Opacity, Transforms</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}