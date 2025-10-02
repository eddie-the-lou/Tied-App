import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import { useUser, TieRequest } from '../context/UserContext';
import LinearGradient from 'react-native-linear-gradient';

const TodaysTieScreen: React.FC = () => {
  const { user, addTieRequest } = useUser();
  const [selectedCategory, setSelectedCategory] = useState<'dates' | 'friends' | 'collaborators' | null>(null);
  const [selectedTiles, setSelectedTiles] = useState<string[]>([]);
  const [selectedRefiners, setSelectedRefiners] = useState<string[]>([]);
  const [details, setDetails] = useState({
    cadence: 'Once',
    timeOfDay: 'Afternoon',
    location: 'On campus',
  });
  const [showRefinersModal, setShowRefinersModal] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('');
  const [showCustomPrompt, setShowCustomPrompt] = useState(false);

  const categoryData = {
    friends: {
      title: 'Friends',
      tiles: [
        'Fitness', 'Sports', 'Music', 'Arts', 'Gaming', 'Cooking', 'Reading',
        'Travel', 'Outdoors', 'Nightlife/Events', 'Volunteer', 'Language Exchange',
        'Board/Card Games', 'Coffee/Study', 'Deep Conversations'
      ],
      refiners: {
        'Fitness': ['Lifting', 'Running', 'Yoga', 'Pilates', 'Climbing', 'Class buddy', 'Accountability'],
        'Sports': ['Basketball', 'Soccer', 'Tennis', 'Pickleball', 'Ultimate', 'Intramurals'],
        'Music': ['Concerts', 'Jamming', 'Singing', 'Production', 'Choir', 'Open mics'],
        'Arts': ['Drawing', 'Painting', 'Photography', 'Film', 'Museums', 'Theater'],
        'Gaming': ['PC', 'Console', 'Switch', 'Co-op', 'Strategy', 'FPS', 'Retro'],
        'Cooking': ['Meal prep', 'Baking', 'Trying new spots', 'Potlucks'],
        'Reading': ['Book club', 'Nonfiction', 'Fiction', 'Essays', 'Poetry'],
        'Travel': ['Day trips', 'Weekend getaways', 'Thrifting walks', 'City exploring'],
        'Outdoors': ['Hiking', 'Running trails', 'Biking', 'Sunrise/sunset'],
        'Nightlife/Events': ['Parties', 'Live music', 'Comedy', 'Campus events'],
        'Volunteer': ['Tutoring', 'Community service', 'Fundraisers'],
        'Language Exchange': ['Spanish', 'Mandarin', 'French', 'Japanese', 'Korean'],
        'Board/Card Games': ['Catan', 'Chess', 'Poker', 'Mahjong', 'D&D'],
        'Coffee/Study': ['Pomodoro', 'Quiet study', 'Cafe hopping'],
        'Deep Conversations': ['Philosophy', 'Startups', 'Psychology', 'Faith'],
      }
    },
    dates: {
      title: 'Dates',
      tiles: ['Vibe', 'Activity', 'Intent', 'Affinity'],
      refiners: {
        'Vibe': ['Chill/low-pressure', 'Playful', 'Deep talks', 'Adventurous'],
        'Activity': ['Coffee', 'Walk', 'Museum', 'Live music', 'Food crawl', 'Outdoors'],
        'Intent': ['Open to casual', 'Dating', 'Relationship-minded'],
        'Affinity': ['Same major', 'Similar culture', 'Same faith', 'Startup-minded', 'Fitness-oriented'],
      }
    },
    collaborators: {
      title: 'Collaborators',
      tiles: ['Domain', 'Role', 'Project Type', 'Timeline'],
      refiners: {
        'Domain': ['Software/AI', 'Design/UX', 'Content/Creator', 'Research', 'Business/Marketing', 'Social Impact'],
        'Role': ['Engineer', 'Designer', 'PM', 'Researcher', 'Marketer/Growth', 'Ops'],
        'Project Type': ['Hackathon', 'Startup', 'Class project', 'Research lab', 'Creator collab'],
        'Timeline': ['Weekend', '2–4 weeks', 'Semester', 'Ongoing'],
      }
    }
  };

  const handleTileSelect = (tile: string) => {
    if (selectedTiles.includes(tile)) {
      setSelectedTiles(prev => prev.filter(t => t !== tile));
      setSelectedRefiners([]);
    } else {
      setSelectedTiles([tile]);
      setSelectedRefiners([]);
    }
  };

  const handleRefinerSelect = (refiner: string) => {
    if (selectedRefiners.includes(refiner)) {
      setSelectedRefiners(prev => prev.filter(r => r !== refiner));
    } else {
      setSelectedRefiners(prev => [...prev, refiner]);
    }
  };

  const generatePrompt = () => {
    if (selectedTiles.length === 0) return '';
    
    const tile = selectedTiles[0];
    const refiners = selectedRefiners.length > 0 ? selectedRefiners.join(', ') : 'flexible';
    const cadence = details.cadence;
    const timeOfDay = details.timeOfDay;
    const location = details.location;
    
    return `Looking for a ${tile} partner ${cadence.toLowerCase()} ${timeOfDay.toLowerCase()} ${location.toLowerCase()}.`;
  };

  const handleUsePrompt = () => {
    const prompt = generatePrompt();
    if (prompt) {
      createTieRequest(prompt);
    }
  };

  const handleEditPrompt = () => {
    setCustomPrompt(generatePrompt());
    setShowCustomPrompt(true);
  };

  const handleStartDrop = () => {
    const prompt = customPrompt || generatePrompt();
    if (prompt.trim()) {
      createTieRequest(prompt);
    } else {
      Alert.alert('Error', 'Please enter a request');
    }
  };

  const createTieRequest = (requestText: string) => {
    if (!user) return;

    const tieRequest: TieRequest = {
      id: Date.now().toString(),
      userId: user.id,
      userName: user.name,
      userProfilePicture: user.profilePicture,
      request: requestText,
      category: selectedCategory!,
      refiners: selectedRefiners,
      details,
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours
    };

    addTieRequest(tieRequest);
    
    // Reset form
    setSelectedCategory(null);
    setSelectedTiles([]);
    setSelectedRefiners([]);
    setDetails({
      cadence: 'Once',
      timeOfDay: 'Afternoon',
      location: 'On campus',
    });
    setCustomPrompt('');
    setShowCustomPrompt(false);
    
    Alert.alert('Success', 'Your Tie request has been sent!');
  };

  const renderCategorySelection = () => (
    <View style={styles.categoryContainer}>
      <Text style={styles.sectionTitle}>Choose Your Connection Type</Text>
      <View style={styles.categoryButtons}>
        {Object.entries(categoryData).map(([key, data]) => (
          <TouchableOpacity
            key={key}
            style={[
              styles.categoryButton,
              selectedCategory === key && styles.categoryButtonSelected
            ]}
            onPress={() => setSelectedCategory(key as any)}
          >
            <Text style={[
              styles.categoryButtonText,
              selectedCategory === key && styles.categoryButtonTextSelected
            ]}>
              {data.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderTiles = () => {
    if (!selectedCategory) return null;
    
    const data = categoryData[selectedCategory];
    
    return (
      <View style={styles.tilesContainer}>
        <Text style={styles.sectionTitle}>Step 1: Select Categories</Text>
        <View style={styles.tilesGrid}>
          {data.tiles.map(tile => (
            <TouchableOpacity
              key={tile}
              style={[
                styles.tile,
                selectedTiles.includes(tile) && styles.tileSelected
              ]}
              onPress={() => handleTileSelect(tile)}
            >
              <Text style={[
                styles.tileText,
                selectedTiles.includes(tile) && styles.tileTextSelected
              ]}>
                {tile}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
  };

  const renderRefiners = () => {
    if (selectedTiles.length === 0) return null;
    
    const tile = selectedTiles[0];
    const refiners = categoryData[selectedCategory!].refiners[tile] || [];
    
    return (
      <View style={styles.refinersContainer}>
        <Text style={styles.sectionTitle}>Step 2: Refine Your Search</Text>
        <View style={styles.refinersGrid}>
          {refiners.slice(0, 8).map(refiner => (
            <TouchableOpacity
              key={refiner}
              style={[
                styles.refinerChip,
                selectedRefiners.includes(refiner) && styles.refinerChipSelected
              ]}
              onPress={() => handleRefinerSelect(refiner)}
            >
              <Text style={[
                styles.refinerChipText,
                selectedRefiners.includes(refiner) && styles.refinerChipTextSelected
              ]}>
                {refiner}
              </Text>
            </TouchableOpacity>
          ))}
          {refiners.length > 8 && (
            <TouchableOpacity
              style={styles.moreChip}
              onPress={() => setShowRefinersModal(true)}
            >
              <Text style={styles.moreChipText}>More...</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[
              styles.refinerChip,
              selectedRefiners.includes('I\'m flexible') && styles.refinerChipSelected
            ]}
            onPress={() => handleRefinerSelect('I\'m flexible')}
          >
            <Text style={[
              styles.refinerChipText,
              selectedRefiners.includes('I\'m flexible') && styles.refinerChipTextSelected
            ]}>
              I'm flexible
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.refinerChip,
              selectedRefiners.includes('Surprise me') && styles.refinerChipSelected
            ]}
            onPress={() => handleRefinerSelect('Surprise me')}
          >
            <Text style={[
              styles.refinerChipText,
              selectedRefiners.includes('Surprise me') && styles.refinerChipTextSelected
            ]}>
              Surprise me
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderDetails = () => {
    if (selectedTiles.length === 0) return null;
    
    return (
      <View style={styles.detailsContainer}>
        <Text style={styles.sectionTitle}>Step 3: Details</Text>
        
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Cadence:</Text>
          <View style={styles.detailOptions}>
            {['Once', 'Weekly', '3×week'].map(option => (
              <TouchableOpacity
                key={option}
                style={[
                  styles.detailOption,
                  details.cadence === option && styles.detailOptionSelected
                ]}
                onPress={() => setDetails(prev => ({ ...prev, cadence: option }))}
              >
                <Text style={[
                  styles.detailOptionText,
                  details.cadence === option && styles.detailOptionTextSelected
                ]}>
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Time:</Text>
          <View style={styles.detailOptions}>
            {['Morning', 'Afternoon', 'Night'].map(option => (
              <TouchableOpacity
                key={option}
                style={[
                  styles.detailOption,
                  details.timeOfDay === option && styles.detailOptionSelected
                ]}
                onPress={() => setDetails(prev => ({ ...prev, timeOfDay: option }))}
              >
                <Text style={[
                  styles.detailOptionText,
                  details.timeOfDay === option && styles.detailOptionTextSelected
                ]}>
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Location:</Text>
          <View style={styles.detailOptions}>
            {['On campus', 'Near me', 'Remote'].map(option => (
              <TouchableOpacity
                key={option}
                style={[
                  styles.detailOption,
                  details.location === option && styles.detailOptionSelected
                ]}
                onPress={() => setDetails(prev => ({ ...prev, location: option }))}
              >
                <Text style={[
                  styles.detailOptionText,
                  details.location === option && styles.detailOptionTextSelected
                ]}>
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    );
  };

  const renderSuggestedPrompt = () => {
    if (selectedTiles.length === 0) return null;
    
    return (
      <View style={styles.suggestedPromptContainer}>
        <Text style={styles.suggestedPromptTitle}>Suggested Prompt</Text>
        <Text style={styles.suggestedPromptText}>{generatePrompt()}</Text>
        <Text style={styles.microcopy}>Pick 1–2 tiles, a few chips, and we'll write it for you.</Text>
        
        <View style={styles.promptButtons}>
          <TouchableOpacity
            style={styles.promptButton}
            onPress={handleUsePrompt}
          >
            <Text style={styles.promptButtonText}>Use Prompt</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.promptButton}
            onPress={handleEditPrompt}
          >
            <Text style={styles.promptButtonText}>Edit</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.promptButton, styles.startDropButton]}
            onPress={handleStartDrop}
          >
            <Text style={styles.startDropButtonText}>Start Drop</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#6366f1', '#8b5cf6', '#a855f7']}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Today's Tie</Text>
          <Text style={styles.subtitle}>You get one Tie per day, use it wisely.</Text>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {renderCategorySelection()}
          {renderTiles()}
          {renderRefiners()}
          {renderDetails()}
          {renderSuggestedPrompt()}
        </ScrollView>

        <Modal
          visible={showCustomPrompt}
          animationType="slide"
          transparent={true}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Edit Your Request</Text>
              <TextInput
                style={styles.promptInput}
                value={customPrompt}
                onChangeText={setCustomPrompt}
                multiline
                placeholder="Enter your request..."
                placeholderTextColor="#9ca3af"
              />
              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={styles.modalButton}
                  onPress={() => setShowCustomPrompt(false)}
                >
                  <Text style={styles.modalButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, styles.modalButtonPrimary]}
                  onPress={handleStartDrop}
                >
                  <Text style={styles.modalButtonPrimaryText}>Send</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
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
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 24,
  },
  categoryContainer: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
    marginBottom: 16,
  },
  categoryButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  categoryButton: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  categoryButtonSelected: {
    backgroundColor: 'white',
  },
  categoryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
  categoryButtonTextSelected: {
    color: '#6366f1',
  },
  tilesContainer: {
    marginBottom: 30,
  },
  tilesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  tile: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  tileSelected: {
    backgroundColor: 'white',
  },
  tileText: {
    fontSize: 14,
    fontWeight: '500',
    color: 'white',
  },
  tileTextSelected: {
    color: '#6366f1',
  },
  refinersContainer: {
    marginBottom: 30,
  },
  refinersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  refinerChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  refinerChipSelected: {
    backgroundColor: 'white',
  },
  refinerChipText: {
    fontSize: 12,
    color: 'white',
  },
  refinerChipTextSelected: {
    color: '#6366f1',
  },
  moreChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  moreChipText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  detailsContainer: {
    marginBottom: 30,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  detailLabel: {
    fontSize: 16,
    color: 'white',
    width: 80,
    fontWeight: '500',
  },
  detailOptions: {
    flexDirection: 'row',
    gap: 8,
  },
  detailOption: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  detailOptionSelected: {
    backgroundColor: 'white',
  },
  detailOptionText: {
    fontSize: 12,
    color: 'white',
  },
  detailOptionTextSelected: {
    color: '#6366f1',
  },
  suggestedPromptContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  suggestedPromptTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    marginBottom: 8,
  },
  suggestedPromptText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 8,
    lineHeight: 24,
  },
  microcopy: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 16,
  },
  promptButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  promptButton: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  promptButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: 'white',
  },
  startDropButton: {
    backgroundColor: 'white',
  },
  startDropButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6366f1',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    width: '90%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  promptInput: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#1f2937',
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#6b7280',
  },
  modalButtonPrimary: {
    backgroundColor: '#6366f1',
  },
  modalButtonPrimaryText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
});

export default TodaysTieScreen;
