import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import screens
import OnboardingScreen from './src/screens/OnboardingScreen';
import PersonalityQuizScreen from './src/screens/PersonalityQuizScreen';
import PersonalityReportScreen from './src/screens/PersonalityReportScreen';
import SuggestedTiesScreen from './src/screens/SuggestedTiesScreen';
import TodaysTieScreen from './src/screens/TodaysTieScreen';
import MyTiesScreen from './src/screens/MyTiesScreen';
import TalkToTyScreen from './src/screens/TalkToTyScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import UserProfileScreen from './src/screens/UserProfileScreen';
import CompatibilityReportScreen from './src/screens/CompatibilityReportScreen';

// Import context
import { UserProvider } from './src/context/UserContext';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;

          switch (route.name) {
            case 'SuggestedTies':
              iconName = 'people';
              break;
            case 'TodaysTie':
              iconName = 'today';
              break;
            case 'MyTies':
              iconName = 'favorite';
              break;
            case 'TalkToTy':
              iconName = 'chat';
              break;
            case 'Profile':
              iconName = 'person';
              break;
            default:
              iconName = 'help';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#6366f1',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="SuggestedTies" 
        component={SuggestedTiesScreen}
        options={{ title: 'Suggested Ties' }}
      />
      <Tab.Screen 
        name="TodaysTie" 
        component={TodaysTieScreen}
        options={{ title: "Today's Tie" }}
      />
      <Tab.Screen 
        name="MyTies" 
        component={MyTiesScreen}
        options={{ title: 'My Ties' }}
      />
      <Tab.Screen 
        name="TalkToTy" 
        component={TalkToTyScreen}
        options={{ title: 'Talk to Ty' }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

const App = () => {
  const [isOnboardingComplete, setIsOnboardingComplete] = useState<boolean | null>(null);

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  const checkOnboardingStatus = async () => {
    try {
      const onboardingComplete = await AsyncStorage.getItem('onboardingComplete');
      setIsOnboardingComplete(onboardingComplete === 'true');
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      setIsOnboardingComplete(false);
    }
  };

  if (isOnboardingComplete === null) {
    // Loading screen
    return null;
  }

  return (
    <UserProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {!isOnboardingComplete ? (
            <>
              <Stack.Screen name="Onboarding" component={OnboardingScreen} />
              <Stack.Screen name="PersonalityQuiz" component={PersonalityQuizScreen} />
              <Stack.Screen name="PersonalityReport" component={PersonalityReportScreen} />
            </>
          ) : (
            <>
              <Stack.Screen name="MainTabs" component={MainTabs} />
              <Stack.Screen name="UserProfile" component={UserProfileScreen} />
              <Stack.Screen name="CompatibilityReport" component={CompatibilityReportScreen} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </UserProvider>
  );
};

export default App;
