import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface PersonalityProfile {
  openness: number;
  conscientiousness: number;
  extraversion: number;
  agreeableness: number;
  neuroticism: number;
  overallScore: number;
  traits: string[];
  description: string;
}

export interface UserInterests {
  hobbyCategories: string[];
  vocationalCategories: string[];
  datingCategories: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  username: string;
  profilePicture?: string;
  personalityProfile?: PersonalityProfile;
  interests: UserInterests;
  createdAt: Date;
  isOnboardingComplete: boolean;
}

export interface TieRequest {
  id: string;
  userId: string;
  userName: string;
  userProfilePicture?: string;
  request: string;
  category: 'dates' | 'friends' | 'collaborators';
  refiners: string[];
  details: {
    cadence: string;
    timeOfDay: string;
    location: string;
  };
  createdAt: Date;
  expiresAt: Date;
}

export interface TieResponse {
  id: string;
  tieRequestId: string;
  responderId: string;
  responderName: string;
  responderProfilePicture?: string;
  status: 'pending' | 'accepted' | 'declined';
  createdAt: Date;
}

interface UserContextType {
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  updateUserProfile: (updates: Partial<UserProfile>) => void;
  tieRequests: TieRequest[];
  setTieRequests: (requests: TieRequest[]) => void;
  tieResponses: TieResponse[];
  setTieResponses: (responses: TieResponse[]) => void;
  addTieRequest: (request: TieRequest) => void;
  addTieResponse: (response: TieResponse) => void;
  calculateCompatibility: (user1: UserProfile, user2: UserProfile) => number;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [tieRequests, setTieRequests] = useState<TieRequest[]>([]);
  const [tieResponses, setTieResponses] = useState<TieResponse[]>([]);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const userData = await AsyncStorage.getItem('userProfile');
      if (userData) {
        const parsedUser = JSON.parse(userData);
        setUser({
          ...parsedUser,
          createdAt: new Date(parsedUser.createdAt),
        });
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const updateUserProfile = async (updates: Partial<UserProfile>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      try {
        await AsyncStorage.setItem('userProfile', JSON.stringify(updatedUser));
      } catch (error) {
        console.error('Error saving user data:', error);
      }
    }
  };

  const addTieRequest = (request: TieRequest) => {
    setTieRequests(prev => [...prev, request]);
  };

  const addTieResponse = (response: TieResponse) => {
    setTieResponses(prev => [...prev, response]);
  };

  const calculateCompatibility = (user1: UserProfile, user2: UserProfile): number => {
    if (!user1.personalityProfile || !user2.personalityProfile) {
      return 0;
    }

    const profile1 = user1.personalityProfile;
    const profile2 = user2.personalityProfile;

    // Calculate Big Five compatibility
    const opennessDiff = Math.abs(profile1.openness - profile2.openness);
    const conscientiousnessDiff = Math.abs(profile1.conscientiousness - profile2.conscientiousness);
    const extraversionDiff = Math.abs(profile1.extraversion - profile2.extraversion);
    const agreeablenessDiff = Math.abs(profile1.agreeableness - profile2.agreeableness);
    const neuroticismDiff = Math.abs(profile1.neuroticism - profile2.neuroticism);

    // Lower differences = higher compatibility
    const personalityCompatibility = 100 - (
      (opennessDiff + conscientiousnessDiff + extraversionDiff + agreeablenessDiff + neuroticismDiff) / 5
    );

    // Calculate interest overlap
    const hobbyOverlap = calculateOverlap(user1.interests.hobbyCategories, user2.interests.hobbyCategories);
    const vocationalOverlap = calculateOverlap(user1.interests.vocationalCategories, user2.interests.vocationalCategories);
    const datingOverlap = calculateOverlap(user1.interests.datingCategories, user2.interests.datingCategories);

    const interestCompatibility = (hobbyOverlap + vocationalOverlap + datingOverlap) / 3 * 100;

    // Weighted average (70% personality, 30% interests)
    return Math.round((personalityCompatibility * 0.7) + (interestCompatibility * 0.3));
  };

  const calculateOverlap = (arr1: string[], arr2: string[]): number => {
    const set1 = new Set(arr1);
    const set2 = new Set(arr2);
    const intersection = new Set([...set1].filter(x => set2.has(x)));
    const union = new Set([...set1, ...set2]);
    return intersection.size / union.size;
  };

  const value: UserContextType = {
    user,
    setUser,
    updateUserProfile,
    tieRequests,
    setTieRequests,
    tieResponses,
    setTieResponses,
    addTieRequest,
    addTieResponse,
    calculateCompatibility,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};
