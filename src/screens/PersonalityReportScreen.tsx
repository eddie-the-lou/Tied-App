import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Animated,
} from 'react-native';
import { useUser } from '../context/UserContext';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface PersonalityReportScreenProps {
  navigation: any;
}

const PersonalityReportScreen: React.FC<PersonalityReportScreenProps> = ({ navigation }) => {
  const { user } = useUser();
  const [currentSection, setCurrentSection] = useState(0);
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  const personalityProfile = user?.personalityProfile;
  if (!personalityProfile) {
    return null;
  }

  const sections = [
    {
      title: "Your Personality Profile",
      content: personalityProfile.description,
      emoji: "🎭"
    },
    {
      title: "Your Key Traits",
      content: personalityProfile.traits.join(", "),
      emoji: "✨"
    },
    {
      title: "Compatibility Score",
      content: `You're ${personalityProfile.overallScore}% compatible with others!`,
      emoji: "💫"
    },
    {
      title: "Ready to Connect",
      content: "Now let's find your perfect matches!",
      emoji: "🚀"
    }
  ];

  const renderSection = (section: any, index: number) => (
    <Animated.View
      key={index}
      style={[
        styles.section,
        { opacity: fadeAnim }
      ]}
    >
      <Text style={styles.emoji}>{section.emoji}</Text>
      <Text style={styles.sectionTitle}>{section.title}</Text>
      <Text style={styles.sectionContent}>{section.content}</Text>
    </Animated.View>
  );

  const handleContinue = async () => {
    await AsyncStorage.setItem('onboardingComplete', 'true');
    navigation.navigate('MainTabs');
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#6366f1', '#8b5cf6', '#a855f7']}
        style={styles.gradient}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Text style={styles.title}>Your Personality Report</Text>
            <Text style={styles.subtitle}>
              Here's what we discovered about you, {user?.name}!
            </Text>
          </View>

          <View style={styles.reportContainer}>
            {sections.map((section, index) => renderSection(section, index))}
          </View>

          <View style={styles.bigFiveContainer}>
            <Text style={styles.bigFiveTitle}>Your Big Five Scores</Text>
            <View style={styles.traitsContainer}>
              <View style={styles.traitRow}>
                <Text style={styles.traitLabel}>Openness</Text>
                <View style={styles.traitBar}>
                  <View 
                    style={[
                      styles.traitFill, 
                      { width: `${personalityProfile.openness * 20}%` }
                    ]} 
                  />
                </View>
                <Text style={styles.traitScore}>{personalityProfile.openness}/5</Text>
              </View>
              
              <View style={styles.traitRow}>
                <Text style={styles.traitLabel}>Conscientiousness</Text>
                <View style={styles.traitBar}>
                  <View 
                    style={[
                      styles.traitFill, 
                      { width: `${personalityProfile.conscientiousness * 20}%` }
                    ]} 
                  />
                </View>
                <Text style={styles.traitScore}>{personalityProfile.conscientiousness}/5</Text>
              </View>
              
              <View style={styles.traitRow}>
                <Text style={styles.traitLabel}>Extraversion</Text>
                <View style={styles.traitBar}>
                  <View 
                    style={[
                      styles.traitFill, 
                      { width: `${personalityProfile.extraversion * 20}%` }
                    ]} 
                  />
                </View>
                <Text style={styles.traitScore}>{personalityProfile.extraversion}/5</Text>
              </View>
              
              <View style={styles.traitRow}>
                <Text style={styles.traitLabel}>Agreeableness</Text>
                <View style={styles.traitBar}>
                  <View 
                    style={[
                      styles.traitFill, 
                      { width: `${personalityProfile.agreeableness * 20}%` }
                    ]} 
                  />
                </View>
                <Text style={styles.traitScore}>{personalityProfile.agreeableness}/5</Text>
              </View>
              
              <View style={styles.traitRow}>
                <Text style={styles.traitLabel}>Neuroticism</Text>
                <View style={styles.traitBar}>
                  <View 
                    style={[
                      styles.traitFill, 
                      { width: `${personalityProfile.neuroticism * 20}%` }
                    ]} 
                  />
                </View>
                <Text style={styles.traitScore}>{personalityProfile.neuroticism}/5</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
            <Text style={styles.continueButtonText}>Start Connecting!</Text>
          </TouchableOpacity>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
  },
  reportContainer: {
    marginBottom: 40,
  },
  section: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    alignItems: 'center',
  },
  emoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
    marginBottom: 12,
    textAlign: 'center',
  },
  sectionContent: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: 24,
  },
  bigFiveContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 24,
    marginBottom: 40,
  },
  bigFiveTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
    marginBottom: 20,
    textAlign: 'center',
  },
  traitsContainer: {
    gap: 16,
  },
  traitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  traitLabel: {
    fontSize: 14,
    color: 'white',
    width: 120,
    fontWeight: '500',
  },
  traitBar: {
    flex: 1,
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  traitFill: {
    height: '100%',
    backgroundColor: 'white',
    borderRadius: 4,
  },
  traitScore: {
    fontSize: 14,
    color: 'white',
    fontWeight: '600',
    width: 30,
    textAlign: 'right',
  },
  continueButton: {
    backgroundColor: 'white',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  continueButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6366f1',
  },
});

export default PersonalityReportScreen;
