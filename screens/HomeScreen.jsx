import React, { useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StatusBar } from 'react-native';

import {  Play, Plus, Rss } from 'lucide-react-native';

// Mock data
const featuredContent = {
  title: 'STELLAR',
  subtitle: 'VOYAGE',
  genres: ['SCI-FI', 'ADVENTURE', '2024'],
  image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&q=80'
};

const continueWatching = [
  {
    id: 1,
    title: 'The Witcher',
    season: 'S2:E1',
    timeLeft: '45m left',
    progress: 0.3,
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=80'
  },
  {
    id: 2,
    title: 'Breaking Bad',
    season: 'S5:E14',
    timeLeft: '12m left',
    progress: 0.75,
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&q=80'
  }
];

// Home Screen Component
export default function HomeScreen() {
  return (
    <ScrollView className="flex-1 bg-black">
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 pt-12 pb-4">
        <View className="flex-row items-center">
          <View className="bg-red-600 w-12 h-12 rounded-lg items-center justify-center mr-3">
            <Text className="text-white text-2xl font-bold">🎬</Text>
          </View>
          <Text className="text-white text-3xl font-bold">FLIX</Text>
        </View>
        <View className="flex-row items-center space-x-4">
          <Rss size={24} color="white" />
          <View className="bg-orange-300 w-10 h-10 rounded-lg" />
        </View>
      </View>

      {/* Navigation Tabs */}
      <View className="flex-row justify-center gap-4 py-4">
        <Text className="text-white text-lg font-semibold">TV Shows</Text>
        <Text className="text-white text-lg font-semibold">Movies</Text>
        <Text className="text-white text-lg font-semibold">Categories</Text>
      </View>

      {/* Featured Content */}
      <View className="relative h-96 mt-4">
        <Image 
          source={{ uri: featuredContent.image }}
          className="w-full h-full"
          resizeMode="cover"
        />
        <View className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black">
          <Text className="text-white text-5xl font-bold text-center">
            {featuredContent.title}
          </Text>
          <Text className="text-red-600 text-5xl font-bold text-center mt-2">
            {featuredContent.subtitle}
          </Text>
          
          <View className="flex-row justify-center items-center space-x-3 mt-4">
            {featuredContent.genres.map((genre, index) => (
              <React.Fragment key={genre}>
                <Text className="text-gray-300 text-sm font-semibold">{genre}</Text>
                {index < featuredContent.genres.length - 1 && (
                  <View className="w-1 h-1 bg-red-600 rounded-full" />
                )}
              </React.Fragment>
            ))}
          </View>

          {/* Action Buttons */}
          <View className="flex-row space-x-4 mt-6">
            <TouchableOpacity  className="flex-1 bg-white rounded-lg py-4 flex-row items-center justify-center">
              <Play size={24} color="black" fill="black" />
              <Text className="text-black text-lg font-bold ml-2">Play</Text>
            </TouchableOpacity>
            
            <TouchableOpacity className="flex-1 bg-gray-800/80 rounded-lg py-4 flex-row items-center justify-center">
              <Plus size={24} color="white" />
              <Text className="text-white text-lg font-bold ml-2">My List</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Continue Watching */}
      <View className="px-4 mt-8 mb-24">
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-white text-2xl font-bold">Continue Watching</Text>
          <Text className="text-gray-400 text-lg">›</Text>
        </View>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="space-x-4">
          {continueWatching.map((item) => (
            <View key={item.id} className="mr-4">
              <View className="relative">
                <Image 
                  source={{ uri: item.image }}
                  className="w-64 h-36 rounded-lg"
                  resizeMode="cover"
                />
                <View className="absolute bottom-0 left-0 right-0 bg-red-600 h-1">
                  <View 
                    className="bg-red-600 h-full" 
                    style={{ width: `${item.progress * 100}%` }}
                  />
                </View>
              </View>
              
              <View className="flex-row items-center justify-between mt-2">
                <View>
                  <Text className="text-white text-lg font-semibold">{item.title}</Text>
                  <Text className="text-gray-400 text-sm">
                    {item.season} • {item.timeLeft}
                  </Text>
                </View>
                <TouchableOpacity>
                  <Text className="text-white text-2xl">⋮</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );
}

// Placeholder Screens






