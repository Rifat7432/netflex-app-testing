import React, { useState, useEffect, useMemo } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  TextInput,
  Switch,
  ActivityIndicator,
} from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  Home,
  Search,
  PlayCircle,
  Download,
  Menu,
  Play,
  Plus,
  Rss,
  ChevronLeft,
  Clock,
  X,
  Eye,
  EyeOff,
  Users,
  ArrowRight,
  Settings as SettingsIcon,
  CreditCard,
  User,
  Star,
} from "lucide-react-native";

// TMDB API Configuration
const TMDB_API_KEY = "879af7e0f1a46860f92898c1784d94a4"; // Users need to get their own free key from https://www.themoviedb.org/settings/api
const TMDB_API_TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4NzlhZjdlMGYxYTQ2ODYwZjkyODk4YzE3ODRkOTRhNCIsIm5iZiI6MTc2NzM0MTczNy4yMzIsInN1YiI6IjY5NTc3ZWE5NTVkODhhMzJmNjdjNzNlNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.ImYFvPnhE-ayCiZWc3aQ4NLG5RlyIslnkMxptk0uZWE";
const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

// API Functions
const fetchTrending = async () => {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/trending/all/week?api_key=${TMDB_API_KEY}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${TMDB_API_TOKEN}`,
        },
      }
    );
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching trending:", error);
    return [];
  }
};

const fetchMoviesByGenre = async (genreId) => {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&with_genres=${genreId}`
    );
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching movies by genre:", error);
    return [];
  }
};

const fetchPopularMovies = async () => {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}`
    );
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching popular movies:", error);
    return [];
  }
};

const fetchPopularTVShows = async () => {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/tv/popular?api_key=${TMDB_API_KEY}`
    );
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching TV shows:", error);
    return [];
  }
};

const searchContent = async (query) => {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/search/multi?api_key=${TMDB_API_KEY}&query=${query}`
    );
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error searching:", error);
    return [];
  }
};

const fetchMovieDetails = async (movieId) => {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/movie/${movieId}?api_key=${TMDB_API_KEY}&append_to_response=videos,credits`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
    return null;
  }
};

const fetchTVDetails = async (tvId) => {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/tv/${tvId}?api_key=${TMDB_API_KEY}&append_to_response=videos,credits`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching TV details:", error);
    return null;
  }
};

// Home Screen Component
function HomeScreen({ navigation }) {
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [featured, setFeatured] = useState(null);
  const [loading, setLoading] = useState(true);
  const [watchHistory, setWatchHistory] = useState([]);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    setLoading(true);
    const trendingData = await fetchTrending();
    const popularData = await fetchPopularMovies();

    setTrending(trendingData.slice(0, 10));
    setPopular(popularData.slice(0, 10));

    if (trendingData.length > 0) {
      setFeatured(trendingData[0]);
    }

    // Load mock watch history
    setWatchHistory(
      trendingData.slice(0, 4).map((item, idx) => ({
        ...item,
        progress: Math.random() * 0.8 + 0.1,
        type:
          idx % 3 === 0
            ? "Resume"
            : idx % 3 === 1
              ? "Watch Again"
              : "Start Over",
      }))
    );

    setLoading(false);
  };

  if (loading) {
    return (
      <View className="flex-1 bg-black items-center justify-center">
        <ActivityIndicator size="large" color="#ef4444" />
      </View>
    );
  }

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
          <TouchableOpacity onPress={() => navigation.navigate("Account")}>
            <View className="bg-orange-300 w-10 h-10 rounded-lg" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Navigation Tabs */}
      <View className="flex-row justify-center space-x-8 py-4">
        <Text className="text-white text-lg font-semibold">TV Shows</Text>
        <Text className="text-white text-lg font-semibold">Movies</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Category")}>
          <Text className="text-white text-lg font-semibold">Categories</Text>
        </TouchableOpacity>
      </View>

      {/* Featured Content */}
      {featured && (
        <TouchableOpacity
          className="relative h-96 mt-4"
          onPress={() =>
            navigation.navigate("MovieDetails", {
              item: featured,
              type: featured.media_type || "movie",
            })
          }
        >
          <Image
            source={{ uri: `${TMDB_IMAGE_BASE_URL}${featured.backdrop_path}` }}
            className="w-full h-full"
            resizeMode="cover"
          />
          <View className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black">
            <Text className="text-white text-4xl font-bold text-center">
              {featured.title || featured.name}
            </Text>

            <View className="flex-row justify-center items-center space-x-3 mt-4">
              <Text className="text-gray-300 text-sm font-semibold">
                {featured.media_type === "tv" ? "TV Show" : "Movie"}
              </Text>
              <View className="w-1 h-1 bg-red-600 rounded-full" />
              <Text className="text-gray-300 text-sm font-semibold">
                {new Date(
                  featured.release_date || featured.first_air_date
                ).getFullYear()}
              </Text>
              <View className="w-1 h-1 bg-red-600 rounded-full" />
              <View className="flex-row items-center">
                <Star size={12} color="#fbbf24" fill="#fbbf24" />
                <Text className="text-gray-300 text-sm font-semibold ml-1">
                  {featured.vote_average?.toFixed(1)}
                </Text>
              </View>
            </View>

            <View className="flex-row space-x-4 mt-6">
              <TouchableOpacity
                className="flex-1 bg-white rounded-lg py-4 flex-row items-center justify-center"
                onPress={() =>
                  navigation.navigate("VideoPlayer", { item: featured })
                }
              >
                <Play size={24} color="black" fill="black" />
                <Text className="text-black text-lg font-bold ml-2">Play</Text>
              </TouchableOpacity>

              <TouchableOpacity className="flex-1 bg-gray-800/80 rounded-lg py-4 flex-row items-center justify-center">
                <Plus size={24} color="white" />
                <Text className="text-white text-lg font-bold ml-2">
                  My List
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      )}

      {/* Continue Watching */}
      {watchHistory.length > 0 && (
        <View className="px-4 mt-8">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-white text-2xl font-bold">
              Continue Watching
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate("WatchHistory")}
            >
              <Text className="text-gray-400 text-lg">›</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {watchHistory.map((item) => (
              <TouchableOpacity
                key={item.id}
                className="mr-4"
                onPress={() =>
                  navigation.navigate("MovieDetails", {
                    item,
                    type: item.media_type || "movie",
                  })
                }
              >
                <View className="relative">
                  <Image
                    source={{
                      uri: `${TMDB_IMAGE_BASE_URL}${item.backdrop_path}`,
                    }}
                    className="w-64 h-36 rounded-lg"
                    resizeMode="cover"
                  />
                  <View className="absolute bottom-0 left-0 right-0 bg-gray-800 h-1">
                    <View
                      className="bg-red-600 h-full"
                      style={{ width: `${item.progress * 100}%` }}
                    />
                  </View>
                </View>

                <View className="flex-row items-center justify-between mt-2 w-64">
                  <View className="flex-1">
                    <Text
                      className="text-white text-base font-semibold"
                      numberOfLines={1}
                    >
                      {item.title || item.name}
                    </Text>
                    <Text className="text-gray-400 text-sm">
                      {item.type} • {Math.round((1 - item.progress) * 120)}m
                      left
                    </Text>
                  </View>
                  <TouchableOpacity>
                    <Text className="text-white text-2xl">⋮</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Trending Now */}
      {trending.length > 0 && (
        <View className="px-4 mt-8">
          <Text className="text-white text-2xl font-bold mb-4">
            Trending Now
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {trending.map((item) => (
              <TouchableOpacity
                key={item.id}
                className="mr-3"
                onPress={() =>
                  navigation.navigate("MovieDetails", {
                    item,
                    type: item.media_type || "movie",
                  })
                }
              >
                <Image
                  source={{ uri: `${TMDB_IMAGE_BASE_URL}${item.poster_path}` }}
                  className="w-32 h-48 rounded-lg"
                  resizeMode="cover"
                />
                <Text
                  className="text-white text-sm font-semibold mt-2 w-32"
                  numberOfLines={1}
                >
                  {item.title || item.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Popular Movies */}
      {popular.length > 0 && (
        <View className="px-4 mt-8 mb-24">
          <Text className="text-white text-2xl font-bold mb-4">
            Popular Movies
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {popular.map((item) => (
              <TouchableOpacity
                key={item.id}
                className="mr-3"
                onPress={() =>
                  navigation.navigate("MovieDetails", {
                    item,
                    type: "movie",
                  })
                }
              >
                <Image
                  source={{ uri: `${TMDB_IMAGE_BASE_URL}${item.poster_path}` }}
                  className="w-32 h-48 rounded-lg"
                  resizeMode="cover"
                />
                <View className="flex-row items-center mt-2">
                  <Star size={12} color="#fbbf24" fill="#fbbf24" />
                  <Text className="text-white text-xs ml-1">
                    {item.vote_average?.toFixed(1)}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </ScrollView>
  );
}

// Movie Details Screen
function MovieDetailsScreen({ route, navigation }) {
  const { item, type } = route.params;
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDetails();
  }, []);

  const loadDetails = async () => {
    const data =
      type === "movie"
        ? await fetchMovieDetails(item.id)
        : await fetchTVDetails(item.id);
    setDetails(data);
    setLoading(false);
  };

  if (loading) {
    return (
      <View className="flex-1 bg-black items-center justify-center">
        <ActivityIndicator size="large" color="#ef4444" />
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-black">
      <View className="relative h-96">
        <Image
          source={{ uri: `${TMDB_IMAGE_BASE_URL}${item.backdrop_path}` }}
          className="w-full h-full"
          resizeMode="cover"
        />
        <TouchableOpacity
          className="absolute top-12 left-4 bg-black/50 p-2 rounded-full"
          onPress={() => navigation.goBack()}
        >
          <ChevronLeft size={28} color="white" />
        </TouchableOpacity>
        <View className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black">
          <View className="bg-red-600 px-3 py-1 rounded self-start mb-2">
            <Text className="text-white text-xs font-bold">
              {type === "movie" ? "MOVIE" : "TV SERIES"}
            </Text>
          </View>
          <Text className="text-white text-3xl font-bold mb-2">
            {details?.title || details?.name}
          </Text>
          <View className="flex-row items-center space-x-3 mb-4">
            <Text className="text-gray-300 text-sm">
              {new Date(
                details?.release_date || details?.first_air_date
              ).getFullYear()}
            </Text>
            <Text className="text-gray-300">•</Text>
            <Text className="text-gray-300 text-sm">
              {details?.runtime
                ? `${details.runtime}m`
                : `${details?.number_of_seasons} Season${details?.number_of_seasons > 1 ? "s" : ""}`}
            </Text>
            <Text className="text-gray-300">•</Text>
            <View className="flex-row items-center">
              <Star size={14} color="#fbbf24" fill="#fbbf24" />
              <Text className="text-gray-300 text-sm ml-1">
                {details?.vote_average?.toFixed(1)}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            className="bg-red-600 rounded-lg py-4 flex-row items-center justify-center"
            onPress={() =>
              navigation.navigate("VideoPlayer", { item: details })
            }
          >
            <Play size={24} color="white" fill="white" />
            <Text className="text-white text-lg font-bold ml-2">Play Now</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View className="px-6 py-6">
        <Text className="text-gray-300 text-base leading-6 mb-6">
          {details?.overview}
        </Text>

        {details?.genres && (
          <View className="mb-6">
            <Text className="text-white text-lg font-bold mb-3">Genres</Text>
            <View className="flex-row flex-wrap">
              {details.genres.map((genre) => (
                <View
                  key={genre.id}
                  className="bg-gray-800 px-4 py-2 rounded-full mr-2 mb-2"
                >
                  <Text className="text-white text-sm">{genre.name}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {details?.credits?.cast && (
          <View className="mb-24">
            <Text className="text-white text-lg font-bold mb-3">Cast</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {details.credits.cast.slice(0, 10).map((actor) => (
                <View key={actor.id} className="mr-4 items-center w-24">
                  {actor.profile_path ? (
                    <Image
                      source={{
                        uri: `${TMDB_IMAGE_BASE_URL}${actor.profile_path}`,
                      }}
                      className="w-20 h-20 rounded-full"
                      resizeMode="cover"
                    />
                  ) : (
                    <View className="w-20 h-20 rounded-full bg-gray-800 items-center justify-center">
                      <User size={32} color="#666" />
                    </View>
                  )}
                  <Text
                    className="text-white text-xs mt-2 text-center"
                    numberOfLines={2}
                  >
                    {actor.name}
                  </Text>
                </View>
              ))}
            </ScrollView>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

// Search Screen
function SearchScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState([
    { id: 1, title: "Stranger Things", type: "TV Show" },
    { id: 2, title: "The Witcher", type: "TV Show" },
    { id: 3, title: "Interstellar", type: "Movie" },
  ]);

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (query.length > 2) {
      setLoading(true);
      const results = await searchContent(query);
      setSearchResults(results);
      setLoading(false);
    } else {
      setSearchResults([]);
    }
  };

  const removeRecentSearch = (id) => {
    setRecentSearches(recentSearches.filter((item) => item.id !== id));
  };

  return (
    <View className="flex-1 bg-black">
      <View className="px-4 pt-12">
        <View className="flex-row items-center space-x-3 mb-4">
          <View className="flex-1 flex-row items-center bg-gray-900 rounded-xl px-4 py-3 border-2 border-red-600">
            <Search size={20} color="#999" />
            <TextInput
              className="flex-1 ml-3 text-white text-base"
              placeholder="Search for movies, shows..."
              placeholderTextColor="#666"
              value={searchQuery}
              onChangeText={handleSearch}
            />
          </View>
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => {
                setSearchQuery("");
                setSearchResults([]);
              }}
            >
              <Text className="text-white text-base">Cancel</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView className="flex-1 px-4">
        {loading ? (
          <View className="py-8">
            <ActivityIndicator size="large" color="#ef4444" />
          </View>
        ) : searchResults.length > 0 ? (
          <View>
            <Text className="text-white text-xl font-bold mb-4">
              Search Results
            </Text>
            <View className="flex-row flex-wrap justify-between">
              {searchResults.map(
                (item) =>
                  item.poster_path && (
                    <TouchableOpacity
                      key={item.id}
                      className="w-[48%] mb-4"
                      onPress={() =>
                        navigation.navigate("MovieDetails", {
                          item,
                          type: item.media_type || "movie",
                        })
                      }
                    >
                      <Image
                        source={{
                          uri: `${TMDB_IMAGE_BASE_URL}${item.poster_path}`,
                        }}
                        className="w-full h-56 rounded-lg"
                        resizeMode="cover"
                      />
                      <Text
                        className="text-white text-sm font-semibold mt-2"
                        numberOfLines={2}
                      >
                        {item.title || item.name}
                      </Text>
                      <View className="flex-row items-center mt-1">
                        <Star size={12} color="#fbbf24" fill="#fbbf24" />
                        <Text className="text-gray-400 text-xs ml-1">
                          {item.vote_average?.toFixed(1)}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  )
              )}
            </View>
          </View>
        ) : searchQuery.length === 0 ? (
          <View>
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-white text-xl font-bold">
                Recent Searches
              </Text>
              <TouchableOpacity onPress={() => setRecentSearches([])}>
                <Text className="text-red-600 text-sm">Clear All</Text>
              </TouchableOpacity>
            </View>
            {recentSearches.map((item) => (
              <TouchableOpacity
                key={item.id}
                className="flex-row items-center justify-between py-4 border-b border-gray-900"
                onPress={() => handleSearch(item.title)}
              >
                <View className="flex-row items-center">
                  <Clock size={20} color="#666" />
                  <View className="ml-4">
                    <Text className="text-white text-base font-semibold">
                      {item.title}
                    </Text>
                    <Text className="text-gray-500 text-sm">{item.type}</Text>
                  </View>
                </View>
                <TouchableOpacity onPress={() => removeRecentSearch(item.id)}>
                  <X size={20} color="#666" />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}

// Watch History Screen
function WatchHistoryScreen({ navigation }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const trending = await fetchTrending();
    const formattedHistory = trending.slice(0, 8).map((item, idx) => ({
      ...item,
      progress: Math.random() * 0.8 + 0.1,
      type:
        idx % 3 === 0 ? "Resume" : idx % 3 === 1 ? "Watch Again" : "Start Over",
      section: idx < 2 ? "TODAY" : idx < 4 ? "YESTERDAY" : "LAST WEEK",
    }));
    setHistory(formattedHistory);
    setLoading(false);
  };

  if (loading) {
    return (
      <View className="flex-1 bg-black items-center justify-center">
        <ActivityIndicator size="large" color="#ef4444" />
      </View>
    );
  }

  const sections = ["TODAY", "YESTERDAY", "LAST WEEK"];

  return (
    <ScrollView className="flex-1 bg-black">
      <View className="flex-row items-center justify-between px-4 pt-12 pb-4">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft size={28} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-2xl font-bold">Watch History</Text>
        <Text className="text-red-600 text-base font-semibold">EDIT</Text>
      </View>

      {sections.map((section) => {
        const sectionData = history.filter((item) => item.section === section);
        if (sectionData.length === 0) return null;

        return (
          <View key={section} className="px-4 mb-8">
            <Text className="text-gray-500 text-sm font-bold mb-4">
              {section}
            </Text>
            {sectionData.map((item) => (
              <TouchableOpacity
                key={item.id}
                className="mb-4"
                onPress={() =>
                  navigation.navigate("MovieDetails", {
                    item,
                    type: item.media_type || "movie",
                  })
                }
              >
                <View className="flex-row">
                  <View className="relative">
                    <Image
                      source={{
                        uri: `${TMDB_IMAGE_BASE_URL}${item.backdrop_path}`,
                      }}
                      className="w-48 h-28 rounded-lg"
                      resizeMode="cover"
                    />
                    <View className="absolute bottom-0 left-0 right-0 bg-gray-800 h-1">
                      <View
                        className="bg-red-600 h-full"
                        style={{ width: `${item.progress * 100}%` }}
                      />
                    </View>
                  </View>

                  <View className="flex-1 ml-4 justify-center">
                    <Text
                      className="text-white text-base font-semibold mb-1"
                      numberOfLines={1}
                    >
                      {item.title || item.name}
                    </Text>
                    <Text className="text-gray-400 text-sm mb-1">
                      {item.media_type === "tv" ? "TV Show" : "Movie"} •{" "}
                      {new Date(
                        item.release_date || item.first_air_date
                      ).getFullYear()}
                    </Text>
                    <Text className="text-red-600 text-sm font-semibold">
                      {item.type}
                    </Text>
                    <Text className="text-gray-400 text-xs">
                      {Math.round((1 - item.progress) * 120)}m remaining
                    </Text>
                  </View>

                  <TouchableOpacity className="justify-center">
                    <Text className="text-white text-2xl">⋮</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        );
      })}
    </ScrollView>
  );
}

// Video Player Screen
function VideoPlayerScreen({ route, navigation }) {
  const { item } = route.params;
  const [isPlaying, setIsPlaying] = useState(false);

  // 🎬 SORT VIDEOS INSIDE COMPONENT
  const trailerKey = useMemo(() => {
    if (!item?.videos?.results?.length) return null;

    const videos = item.videos.results;

    // 1️⃣ Official Trailer
    const officialTrailer = videos.find(
      v =>
        v.site === "YouTube" &&
        v.type === "Trailer" &&
        v.official === true
    );

    if (officialTrailer) return officialTrailer.key;

    // 2️⃣ Any Trailer
    const trailer = videos.find(
      v => v.site === "YouTube" && v.type === "Trailer"
    );

    if (trailer) return trailer.key;

    // 3️⃣ Any YouTube video fallback
    return videos.find(v => v.site === "YouTube")?.key || null;
  }, [item]);

  return (
    <View className="flex-1 bg-black justify-between">

      {/* HEADER */}
      <View className="flex-row items-center justify-between px-4 pt-12">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft size={28} color="white" />
        </TouchableOpacity>

        <View className="items-center flex-1">
          <Text className="text-gray-400 text-sm">NOW PLAYING</Text>
          <Text className="text-white text-lg font-bold" numberOfLines={1}>
            {item.title || item.name}
          </Text>
        </View>

        <Rss size={24} color="white" />
      </View>

      {/* 🎥 VIDEO PLAYER */}
      <View className="flex-1 justify-center items-center">
        {trailerKey ? (
          <YoutubePlayer
            height={300}
            width={"100%"}
            play={isPlaying}
            videoId={trailerKey}
            onChangeState={state => {
              if (state === "ended") setIsPlaying(false);
            }}
          />
        ) : (
          <Text className="text-white">No trailer available</Text>
        )}

      
      </View>

    
    </View>
  );
}

// My List Screen
function MyListScreen({ navigation }) {
  const [myList, setMyList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All", "TV Shows", "Movies", "Recently Added"];

  useEffect(() => {
    loadMyList();
  }, []);

  const loadMyList = async () => {
    const popular = await fetchPopularMovies();
    setMyList(popular.slice(0, 12));
    setLoading(false);
  };

  if (loading) {
    return (
      <View className="flex-1 bg-black items-center justify-center">
        <ActivityIndicator size="large" color="#ef4444" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-black">
      <View className="flex-row items-center justify-between px-4 pt-12 pb-4">
        <Text className="text-white text-3xl font-bold">My List</Text>
        <Text className="text-white text-lg">Edit</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="px-4 mb-6"
      >
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            className={`mr-3 px-6 py-2 rounded-full border ${
              activeTab === tab
                ? "bg-white border-white"
                : "bg-transparent border-white"
            }`}
          >
            <Text
              className={
                activeTab === tab
                  ? "text-black font-bold"
                  : "text-white font-semibold"
              }
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView className="flex-1 px-4">
        <View className="flex-row flex-wrap justify-between">
          {myList.map((item, idx) => (
            <TouchableOpacity
              key={item.id}
              className="w-[48%] mb-4"
              onPress={() =>
                navigation.navigate("MovieDetails", {
                  item,
                  type: "movie",
                })
              }
            >
              <View className="relative">
                <Image
                  source={{ uri: `${TMDB_IMAGE_BASE_URL}${item.poster_path}` }}
                  className="w-full h-56 rounded-lg"
                  resizeMode="cover"
                />
                {idx % 5 === 0 && (
                  <View className="absolute top-2 right-2 bg-red-600 px-3 py-1 rounded">
                    <Text className="text-white text-xs font-bold">NEW</Text>
                  </View>
                )}
                {idx % 7 === 0 && (
                  <View className="absolute bottom-0 left-0 right-0 bg-gray-800 h-1">
                    <View className="bg-red-600 h-full w-2/5" />
                  </View>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

// Category Screen
function CategoryScreen({ navigation }) {
  const [actionMovies, setActionMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadActionMovies();
  }, []);

  const loadActionMovies = async () => {
    const movies = await fetchMoviesByGenre(28); // 28 is Action genre ID
    setActionMovies(movies);
    setLoading(false);
  };

  if (loading) {
    return (
      <View className="flex-1 bg-black items-center justify-center">
        <ActivityIndicator size="large" color="#ef4444" />
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-neutral-900">
      <View className="flex-row items-center justify-between px-4 pt-12 pb-4">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft size={28} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-2xl font-bold">
          Action & Adventure
        </Text>
        <Rss size={24} color="white" />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="px-4 mb-6"
      >
        {["All", "Movies", "TV Shows", "Recently Added"].map((tab, idx) => (
          <TouchableOpacity
            key={tab}
            className={`mr-3 px-6 py-2 rounded-full ${
              idx === 0 ? "bg-red-600" : "bg-neutral-800"
            }`}
          >
            <Text className="text-white font-semibold">{tab}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {actionMovies[0] && (
        <View className="px-4 mb-6">
          <TouchableOpacity
            className="relative h-64 rounded-xl overflow-hidden"
            onPress={() =>
              navigation.navigate("MovieDetails", {
                item: actionMovies[0],
                type: "movie",
              })
            }
          >
            <Image
              source={{
                uri: `${TMDB_IMAGE_BASE_URL}${actionMovies[0].backdrop_path}`,
              }}
              className="w-full h-full"
              resizeMode="cover"
            />
            <View className="absolute top-3 left-3 bg-red-600 px-3 py-1 rounded">
              <Text className="text-white text-xs font-bold">#1 in Movies</Text>
            </View>
            <View className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black">
              <Text className="text-white text-2xl font-bold">
                {actionMovies[0].title}
              </Text>
              <View className="flex-row items-center space-x-2 mb-3">
                <Text className="text-gray-300 text-sm">Action</Text>
                <Text className="text-gray-300">•</Text>
                <Text className="text-gray-300 text-sm">
                  {new Date(actionMovies[0].release_date).getFullYear()}
                </Text>
                <Text className="text-gray-300">•</Text>
                <View className="flex-row items-center">
                  <Star size={12} color="#fbbf24" fill="#fbbf24" />
                  <Text className="text-gray-300 text-sm ml-1">
                    {actionMovies[0].vote_average?.toFixed(1)}
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                className="bg-red-600 rounded-lg py-3 flex-row items-center justify-center"
                onPress={() =>
                  navigation.navigate("VideoPlayer", { item: actionMovies[0] })
                }
              >
                <Play size={20} color="white" fill="white" />
                <Text className="text-white font-bold ml-2">Play Now</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity className="absolute top-3 right-3">
              <Plus size={28} color="white" />
            </TouchableOpacity>
          </TouchableOpacity>
        </View>
      )}

      <View className="px-4">
        <Text className="text-white text-xl font-bold mb-4">Trending Now</Text>
        <View className="flex-row flex-wrap justify-between mb-24">
          {actionMovies.slice(1, 13).map((item) => (
            <TouchableOpacity
              key={item.id}
              className="w-[48%] mb-4"
              onPress={() =>
                navigation.navigate("MovieDetails", {
                  item,
                  type: "movie",
                })
              }
            >
              <Image
                source={{ uri: `${TMDB_IMAGE_BASE_URL}${item.poster_path}` }}
                className="w-full h-56 rounded-lg"
                resizeMode="cover"
              />
              <Text className="text-white font-semibold mt-2" numberOfLines={1}>
                {item.title}
              </Text>
              <View className="flex-row items-center mt-1">
                <Star size={12} color="#fbbf24" fill="#fbbf24" />
                <Text className="text-gray-400 text-xs ml-1">
                  {item.vote_average?.toFixed(1)}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

// Sign In Screen
function SignInScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = () => {
    // Simple validation
    if (email && password) {
      navigation.navigate("MainApp");
    }
  };

  return (
    <ScrollView className="flex-1 bg-black px-6 pt-16">
      <Text className="text-red-600 text-4xl font-bold text-center mb-16">
        STREAMLINE
      </Text>

      <View className="bg-gray-900 rounded-2xl p-8">
        <Text className="text-white text-4xl font-bold mb-8">Sign In</Text>

        <View className="mb-4">
          <TextInput
            className="bg-gray-800 text-white px-4 py-4 rounded-xl text-base"
            placeholder="Email or phone number"
            placeholderTextColor="#666"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View className="mb-6 relative">
          <TextInput
            className="bg-gray-800 text-white px-4 py-4 rounded-xl text-base pr-12"
            placeholder="Password"
            placeholderTextColor="#666"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            className="absolute right-4 top-4"
            onPress={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <Eye size={24} color="#666" />
            ) : (
              <EyeOff size={24} color="#666" />
            )}
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          className="bg-red-600 rounded-xl py-4 mb-6"
          onPress={handleSignIn}
        >
          <Text className="text-white text-center text-lg font-bold">
            Sign In
          </Text>
        </TouchableOpacity>

        <View className="flex-row items-center justify-between mb-6">
          <View className="flex-row items-center">
            <View className="w-5 h-5 bg-gray-700 rounded mr-2" />
            <Text className="text-gray-400">Remember me</Text>
          </View>
          <Text className="text-gray-400">Need help?</Text>
        </View>

        <View className="flex-row items-center my-6">
          <View className="flex-1 h-px bg-gray-700" />
          <Text className="text-gray-500 mx-4">OR</Text>
          <View className="flex-1 h-px bg-gray-700" />
        </View>

        <View className="flex-row items-center justify-center">
          <Text className="text-gray-400">New to StreamLine? </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate("SubscriptionPlan")}
          >
            <Text className="text-white font-bold">Sign up now.</Text>
          </TouchableOpacity>
        </View>

        <Text className="text-gray-600 text-xs text-center mt-6">
          This page is protected by Google reCAPTCHA to ensure you're not a bot.{" "}
          <Text className="text-blue-500">Learn more.</Text>
        </Text>
      </View>
    </ScrollView>
  );
}

// Subscription Plan Screen
function SubscriptionPlanScreen({ navigation }) {
  const [selectedPlan, setSelectedPlan] = useState("Standard");

  const plans = [
    {
      name: "Basic",
      price: "$8.99/mo",
      quality: "720p • Good quality",
      features: [],
    },
    {
      name: "Standard",
      price: "$13.99/mo",
      quality: "1080p • Great video quality",
      features: [
        "Watch on 2 devices",
        "Ad-free movies and TV",
        "Download on phone/tablet",
      ],
      popular: true,
    },
    {
      name: "Premium",
      price: "$17.99/mo",
      quality: "4K + HDR • Best quality",
      features: [],
    },
  ];

  return (
    <ScrollView className="flex-1 bg-neutral-900 px-6 pt-12">
      <View className="flex-row items-center justify-between mb-8">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft size={28} color="white" />
        </TouchableOpacity>
        <Text className="text-red-600 text-2xl font-bold">STREAMFLIX</Text>
        <TouchableOpacity onPress={() => navigation.navigate("SignIn")}>
          <Text className="text-white text-base">Sign In</Text>
        </TouchableOpacity>
      </View>

      <View className="flex-row items-center mb-8">
        <View className="bg-green-600 rounded-full p-2 mr-3">
          <Text className="text-white">✓</Text>
        </View>
        <View>
          <Text className="text-white text-lg font-bold">Account Created</Text>
          <Text className="text-gray-400 text-sm">jane.doe@example.com</Text>
        </View>
      </View>

      <Text className="text-white text-3xl font-bold mb-2">
        Choose your plan
      </Text>
      <Text className="text-gray-400 mb-6">Downgrade or cancel anytime.</Text>

      {plans.map((plan) => (
        <TouchableOpacity
          key={plan.name}
          onPress={() => setSelectedPlan(plan.name)}
          className={`mb-4 p-4 rounded-xl border-2 ${
            selectedPlan === plan.name
              ? "border-red-600 bg-red-950/30"
              : "border-gray-700 bg-neutral-800"
          }`}
        >
          {plan.popular && (
            <View className="bg-red-600 px-3 py-1 rounded-full self-start mb-2">
              <Text className="text-white text-xs font-bold">MOST POPULAR</Text>
            </View>
          )}
          <View className="flex-row items-center justify-between mb-2">
            <Text
              className={`text-2xl font-bold ${selectedPlan === plan.name ? "text-red-600" : "text-white"}`}
            >
              {plan.name}
            </Text>
            <Text className="text-white text-xl font-bold">{plan.price}</Text>
          </View>
          <Text className="text-gray-400 mb-3">{plan.quality}</Text>
          {plan.features.length > 0 && (
            <View>
              {plan.features.map((feature, idx) => (
                <View key={idx} className="flex-row items-center mb-2">
                  <View className="bg-red-600 rounded-full w-5 h-5 items-center justify-center mr-2">
                    <Text className="text-white text-xs">✓</Text>
                  </View>
                  <Text className="text-white">{feature}</Text>
                </View>
              ))}
            </View>
          )}
          <View className="absolute right-4 top-4">
            <View
              className={`w-6 h-6 rounded-full border-2 ${
                selectedPlan === plan.name
                  ? "bg-red-600 border-red-600"
                  : "border-gray-500"
              }`}
            />
          </View>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        className="bg-red-600 rounded-xl py-4 mt-6 mb-8"
        onPress={() => navigation.navigate("MainApp")}
      >
        <Text className="text-white text-center text-lg font-bold">
          Continue to Payment →
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// Settings Screen
function SettingsScreen({ navigation }) {
  const [autoplayNext, setAutoplayNext] = useState(false);
  const [autoplayPreviews, setAutoplayPreviews] = useState(true);

  return (
    <ScrollView className="flex-1 bg-neutral-900">
      <View className="flex-row items-center px-4 pt-12 pb-4">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft size={28} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-2xl font-bold ml-4">Settings</Text>
      </View>

      <View className="px-4 mb-6">
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-gray-500 text-sm font-bold">PROFILES</Text>
          <Text className="text-red-600 text-sm font-semibold">Manage</Text>
        </View>
        <View className="flex-row space-x-4">
          <View className="items-center">
            <View className="w-16 h-16 bg-teal-400 rounded-lg relative">
              <View className="absolute bottom-0 right-0 bg-red-600 rounded-full p-1">
                <Text className="text-white text-xs">✏️</Text>
              </View>
            </View>
            <Text className="text-white text-sm mt-2">Alex</Text>
          </View>
          <View className="items-center">
            <View className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-pink-400 rounded-lg" />
            <Text className="text-white text-sm mt-2">Kids</Text>
          </View>
          <TouchableOpacity className="items-center">
            <View className="w-16 h-16 border-2 border-dashed border-gray-600 rounded-lg items-center justify-center">
              <Plus size={24} color="#666" />
            </View>
            <Text className="text-gray-500 text-sm mt-2">Add</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View className="px-4 mb-6">
        <Text className="text-gray-500 text-sm font-bold mb-4">
          VIDEO PLAYBACK
        </Text>

        <View className="bg-neutral-800 rounded-xl p-4 mb-3 flex-row items-center justify-between">
          <Text className="text-white text-base font-semibold">
            Autoplay Next Episode
          </Text>
          <Switch
            value={autoplayNext}
            onValueChange={setAutoplayNext}
            trackColor={{ false: "#4b5563", true: "#ef4444" }}
            thumbColor="#fff"
          />
        </View>

        <View className="bg-neutral-800 rounded-xl p-4 flex-row items-center justify-between">
          <Text className="text-white text-base font-semibold">
            Autoplay Previews
          </Text>
          <Switch
            value={autoplayPreviews}
            onValueChange={setAutoplayPreviews}
            trackColor={{ false: "#4b5563", true: "#ef4444" }}
            thumbColor="#fff"
          />
        </View>
      </View>

      <TouchableOpacity className="bg-neutral-800 rounded-xl mx-4 p-4 mb-8">
        <Text className="text-white text-center text-base font-semibold">
          Sign Out
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// Account Screen
function AccountScreen({ navigation }) {
  return (
    <ScrollView className="flex-1 bg-neutral-900">
      <View className="flex-row items-center px-4 pt-12 pb-4">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft size={28} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-2xl font-bold ml-4">Account</Text>
      </View>

      <View className="items-center py-8">
        <View className="relative">
          <View className="w-32 h-32 bg-teal-400 rounded-full items-center justify-center">
            <Text className="text-6xl">👤</Text>
          </View>
          <View className="absolute bottom-0 right-0 bg-red-600 rounded-full p-3">
            <Text className="text-white">✏️</Text>
          </View>
        </View>
        <Text className="text-white text-2xl font-bold mt-4">Alex Doe</Text>
        <Text className="text-gray-400 text-base">alex.doe@example.com</Text>
      </View>

      <View className="bg-neutral-800 mx-4 rounded-2xl p-6 mb-6">
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-gray-400 text-sm">CURRENT PLAN</Text>
          <View className="bg-green-700 px-3 py-1 rounded-full">
            <Text className="text-white text-xs font-bold">ACTIVE</Text>
          </View>
        </View>
        <Text className="text-white text-2xl font-bold mb-4">
          Standard HD Plan
        </Text>
        <View className="flex-row items-center mb-4">
          <Text className="text-gray-400 text-sm">
            📅 Next bill: Oct 24, 2023
          </Text>
        </View>
        <TouchableOpacity
          className="bg-red-600 rounded-xl py-3"
          onPress={() => navigation.navigate("Settings")}
        >
          <Text className="text-white text-center font-bold">
            Manage Subscription
          </Text>
        </TouchableOpacity>
      </View>

      <View className="px-4 mb-8">
        <TouchableOpacity className="bg-neutral-800 rounded-xl p-4 mb-3 flex-row items-center justify-between">
          <View className="flex-row items-center">
            <Users size={24} color="white" />
            <Text className="text-white text-base font-semibold ml-4">
              Parental Controls
            </Text>
          </View>
          <ArrowRight size={20} color="#666" />
        </TouchableOpacity>

        <TouchableOpacity
          className="bg-neutral-800 rounded-xl p-4 mb-3 flex-row items-center justify-between"
          onPress={() => navigation.navigate("Settings")}
        >
          <View className="flex-row items-center">
            <SettingsIcon size={24} color="white" />
            <Text className="text-white text-base font-semibold ml-4">
              Settings
            </Text>
          </View>
          <ArrowRight size={20} color="#666" />
        </TouchableOpacity>

        <TouchableOpacity
          className="bg-neutral-800 rounded-xl p-4 mb-8"
          onPress={() => navigation.navigate("SignIn")}
        >
          <View className="flex-row items-center">
            <Text className="text-red-600 text-2xl mr-4">🚪</Text>
            <Text className="text-red-600 text-base font-semibold">
              Sign Out
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// Tab Navigator
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#000",
          borderTopWidth: 0,
          height: 80,
          paddingBottom: 20,
          paddingTop: 10,
        },
        tabBarActiveTintColor: "#ef4444",
        tabBarInactiveTintColor: "#666",
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color }) => <Home size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarIcon: ({ color }) => <Search size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name="My List"
        component={MyListScreen}
        options={{
          tabBarIcon: ({ color }) => <PlayCircle size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={AccountScreen}
        options={{
          tabBarIcon: ({ color }) => <User size={24} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="SignIn" component={SignInScreen} />
        <Stack.Screen
          name="SubscriptionPlan"
          component={SubscriptionPlanScreen}
        />
        <Stack.Screen name="MainApp" component={MainTabs} />
        <Stack.Screen name="MovieDetails" component={MovieDetailsScreen} />
        <Stack.Screen name="WatchHistory" component={WatchHistoryScreen} />
        <Stack.Screen name="VideoPlayer" component={VideoPlayerScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="Category" component={CategoryScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
