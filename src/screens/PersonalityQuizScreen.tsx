import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { useUser } from '../context/UserContext';
import LinearGradient from 'react-native-linear-gradient';

interface PersonalityQuizScreenProps {
  navigation: any;
}

interface Question {
  id: string;
  text: string;
  category: 'openness' | 'conscientiousness' | 'extraversion' | 'agreeableness' | 'neuroticism';
  reverse?: boolean;
}

const questions: Question[] = [
  // Openness questions
  { id: '1', text: 'I enjoy trying new and different foods', category: 'openness' },
  { id: '2', text: 'I have a vivid imagination', category: 'openness' },
  { id: '3', text: 'I enjoy abstract thinking and complex ideas', category: 'openness' },
  { id: '4', text: 'I prefer routine and familiar activities', category: 'openness', reverse: true },
  
  // Conscientiousness questions
  { id: '5', text: 'I always keep my promises', category: 'conscientiousness' },
  { id: '6', text: 'I am organized and methodical in my approach', category: 'conscientiousness' },
  { id: '7', text: 'I often procrastinate on important tasks', category: 'conscientiousness', reverse: true },
  { id: '8', text: 'I pay attention to details', category: 'conscientiousness' },
  
  // Extraversion questions
  { id: '9', text: 'I feel comfortable in large groups of people', category: 'extraversion' },
  { id: '10', text: 'I am the life of the party', category: 'extraversion' },
  { id: '11', text: 'I prefer quiet, solitary activities', category: 'extraversion', reverse: true },
  { id: '12', text: 'I enjoy being the center of attention', category: 'extraversion' },
  
  // Agreeableness questions
  { id: '13', text: 'I trust people easily', category: 'agreeableness' },
  { id: '14', text: 'I am sympathetic to others\' feelings', category: 'agreeableness' },
  { id: '15', text: 'I often argue with others', category: 'agreeableness', reverse: true },
  { id: '16', text: 'I help others even when it inconveniences me', category: 'agreeableness' },
  
  // Neuroticism questions
  { id: '17', text: 'I often worry about things that might go wrong', category: 'neuroticism' },
  { id: '18', text: 'I get stressed out easily', category: 'neuroticism' },
  { id: '19', text: 'I remain calm under pressure', category: 'neuroticism', reverse: true },
  { id: '20', text: 'I often feel anxious or nervous', category: 'neuroticism' },
];

const PersonalityQuizScreen: React.FC<PersonalityQuizScreenProps> = ({ navigation }) => {
  const { user, updateUserProfile } = useUser();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: number }>({});
  const [interests, setInterests] = useState({
    hobbyCategories: [] as string[],
    vocationalCategories: [] as string[],
    datingCategories: [] as string[],
  });

  const hobbyCategories = [
    'Fitness', 'Sports', 'Music', 'Arts', 'Gaming', 'Cooking', 'Reading',
    'Travel', 'Outdoors', 'Nightlife/Events', 'Volunteer', 'Language Exchange',
    'Board/Card Games', 'Coffee/Study', 'Deep Conversations'
  ];

  const vocationalCategories = [
    'Software/AI', 'Design/UX', 'Content/Creator', 'Research', 'Business/Marketing',
    'Social Impact', 'Healthcare', 'Education', 'Finance', 'Media/Entertainment'
  ];

  const datingCategories = [
    'Casual Dating', 'Serious Relationship', 'Marriage-minded', 'Open to Everything',
    'Friends First', 'Activity Partners', 'Study Partners', 'Travel Companions'
  ];

  const handleAnswer = (score: number) => {
    const question = questions[currentQuestion];
    const finalScore = question.reverse ? (6 - score) : score;
    setAnswers(prev => ({ ...prev, [question.id]: finalScore }));
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      // Quiz completed, move to interests selection
    }
  };

  const toggleInterest = (category: 'hobbyCategories' | 'vocationalCategories' | 'datingCategories', item: string) => {
    setInterests(prev => ({
      ...prev,
      [category]: prev[category].includes(item)
        ? prev[category].filter(i => i !== item)
        : [...prev[category], item]
    }));
  };

  const calculatePersonalityProfile = () => {
    const scores = {
      openness: 0,
      conscientiousness: 0,
      extraversion: 0,
      agreeableness: 0,
      neuroticism: 0,
    };

    questions.forEach(question => {
      const answer = answers[question.id];
      if (answer) {
        scores[question.category] += answer;
      }
    });

    // Calculate averages (4 questions per category)
    Object.keys(scores).forEach(key => {
      scores[key as keyof typeof scores] = Math.round(scores[key as keyof typeof scores] / 4);
    });

    // Generate traits and description
    const traits = [];
    const description = generatePersonalityDescription(scores);

    if (scores.openness >= 4) traits.push('Creative', 'Curious', 'Open-minded');
    if (scores.conscientiousness >= 4) traits.push('Organized', 'Reliable', 'Goal-oriented');
    if (scores.extraversion >= 4) traits.push('Outgoing', 'Energetic', 'Social');
    if (scores.agreeableness >= 4) traits.push('Cooperative', 'Trusting', 'Helpful');
    if (scores.neuroticism <= 2) traits.push('Calm', 'Resilient', 'Stable');

    const overallScore = Math.round(
      (scores.openness + scores.conscientiousness + scores.extraversion + scores.agreeableness + (5 - scores.neuroticism)) / 5
    );

    return {
      ...scores,
      traits,
      description,
      overallScore,
    };
  };

  const generatePersonalityDescription = (scores: any) => {
    const descriptions = [];
    
    if (scores.openness >= 4) descriptions.push('You\'re a creative soul who loves exploring new ideas and experiences.');
    if (scores.conscientiousness >= 4) descriptions.push('You\'re incredibly organized and always follow through on your commitments.');
    if (scores.extraversion >= 4) descriptions.push('You\'re the social butterfly who energizes every room you enter.');
    if (scores.agreeableness >= 4) descriptions.push('You\'re the friend everyone turns to for support and understanding.');
    if (scores.neuroticism <= 2) descriptions.push('You handle stress like a champ and keep your cool in any situation.');
    
    return descriptions.join(' ');
  };

  const handleComplete = async () => {
    if (interests.hobbyCategories.length === 0 || interests.vocationalCategories.length === 0) {
      Alert.alert('Incomplete', 'Please select at least one hobby and one vocational category.');
      return;
    }

    const personalityProfile = calculatePersonalityProfile();
    
    if (user) {
      await updateUserProfile({
        personalityProfile,
        interests,
        isOnboardingComplete: true,
      });
      
      navigation.navigate('PersonalityReport');
    }
  };

  const renderQuestion = () => {
    const question = questions[currentQuestion];
    return (
      <View style={styles.questionContainer}>
        <Text style={styles.questionNumber}>
          Question {currentQuestion + 1} of {questions.length}
        </Text>
        <Text style={styles.questionText}>{question.text}</Text>
        
        <View style={styles.scaleContainer}>
          <Text style={styles.scaleLabel}>Strongly Disagree</Text>
          <View style={styles.scaleButtons}>
            {[1, 2, 3, 4, 5].map(score => (
              <TouchableOpacity
                key={score}
                style={styles.scaleButton}
                onPress={() => handleAnswer(score)}
              >
                <Text style={styles.scaleButtonText}>{score}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.scaleLabel}>Strongly Agree</Text>
        </View>
      </View>
    );
  };

  const renderInterests = () => (
    <ScrollView style={styles.interestsContainer}>
      <Text style={styles.sectionTitle}>Select Your Interests</Text>
      
      <Text style={styles.categoryTitle}>Hobby Categories</Text>
      <View style={styles.categoryGrid}>
        {hobbyCategories.map(category => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryChip,
              interests.hobbyCategories.includes(category) && styles.categoryChipSelected
            ]}
            onPress={() => toggleInterest('hobbyCategories', category)}
          >
            <Text style={[
              styles.categoryChipText,
              interests.hobbyCategories.includes(category) && styles.categoryChipTextSelected
            ]}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.categoryTitle}>Vocational Categories</Text>
      <View style={styles.categoryGrid}>
        {vocationalCategories.map(category => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryChip,
              interests.vocationalCategories.includes(category) && styles.categoryChipSelected
            ]}
            onPress={() => toggleInterest('vocationalCategories', category)}
          >
            <Text style={[
              styles.categoryChipText,
              interests.vocationalCategories.includes(category) && styles.categoryChipTextSelected
            ]}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.categoryTitle}>Dating Preferences</Text>
      <View style={styles.categoryGrid}>
        {datingCategories.map(category => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryChip,
              interests.datingCategories.includes(category) && styles.categoryChipSelected
            ]}
            onPress={() => toggleInterest('datingCategories', category)}
          >
            <Text style={[
              styles.categoryChipText,
              interests.datingCategories.includes(category) && styles.categoryChipTextSelected
            ]}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.completeButton} onPress={handleComplete}>
        <Text style={styles.completeButtonText}>Complete Setup</Text>
      </TouchableOpacity>
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#6366f1', '#8b5cf6', '#a855f7']}
        style={styles.gradient}
      >
        {currentQuestion < questions.length ? renderQuestion() : renderInterests()}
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
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  questionContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  questionNumber: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: 20,
  },
  questionText: {
    fontSize: 24,
    fontWeight: '600',
    color: 'white',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 32,
  },
  scaleContainer: {
    alignItems: 'center',
  },
  scaleLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 10,
  },
  scaleButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 10,
  },
  scaleButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scaleButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
  },
  interestsContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 30,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
    marginBottom: 15,
    marginTop: 20,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  categoryChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  categoryChipSelected: {
    backgroundColor: 'white',
  },
  categoryChipText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  categoryChipTextSelected: {
    color: '#6366f1',
  },
  completeButton: {
    backgroundColor: 'white',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 30,
  },
  completeButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6366f1',
  },
});

export default PersonalityQuizScreen;
