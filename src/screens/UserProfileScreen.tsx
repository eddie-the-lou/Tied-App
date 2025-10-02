import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface UserProfileScreenProps {
  navigation: any;
  route: any;
}

const UserProfileScreen: React.FC<UserProfileScreenProps> = ({ navigation, route }) => {
  const { user, compatibilityScore } = route.params || {};

  const handleViewCompatibility = () => {
    navigation.navigate('CompatibilityReport', { user, compatibilityScore });
  };

  const handleStartChat = () => {
    // Navigate to chat screen
    Alert.alert('Start Chat', 'This would open the chat screen');
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#6366f1', '#8b5cf6', '#a855f7']}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.profileCard}>
            <Image
              source={{ uri: user?.profilePicture || 'https://via.placeholder.com/120' }}
              style={styles.profileImage}
            />
            <Text style={styles.userName}>{user?.name}</Text>
            <Text style={styles.userUsername}>@{user?.username}</Text>
            
            <View style={styles.compatibilityBadge}>
              <Text style={styles.compatibilityText}>
                {compatibilityScore || 85}% Compatible
              </Text>
            </View>
          </View>

          <View style={styles.personalityCard}>
            <Text style={styles.cardTitle}>Personality Traits</Text>
            <View style={styles.traitsContainer}>
              {user?.personalityProfile?.traits.map((trait, index) => (
                <View key={index} style={styles.traitChip}>
                  <Text style={styles.traitChipText}>{trait}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.interestsCard}>
            <Text style={styles.cardTitle}>Interests</Text>
            
            <View style={styles.interestSection}>
              <Text style={styles.interestCategory}>Hobbies</Text>
              <View style={styles.interestTags}>
                {user?.interests.hobbyCategories.map((interest, index) => (
                  <View key={index} style={styles.interestTag}>
                    <Text style={styles.interestTagText}>{interest}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.interestSection}>
              <Text style={styles.interestCategory}>Vocational</Text>
              <View style={styles.interestTags}>
                {user?.interests.vocationalCategories.map((interest, index) => (
                  <View key={index} style={styles.interestTag}>
                    <Text style={styles.interestTagText}>{interest}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.interestSection}>
              <Text style={styles.interestCategory}>Dating</Text>
              <View style={styles.interestTags}>
                {user?.interests.datingCategories.map((interest, index) => (
                  <View key={index} style={styles.interestTag}>
                    <Text style={styles.interestTagText}>{interest}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <View style={styles.bigFiveCard}>
            <Text style={styles.cardTitle}>Personality Scores</Text>
            
            <View style={styles.traitRow}>
              <Text style={styles.traitLabel}>Openness</Text>
              <View style={styles.traitBar}>
                <View 
                  style={[
                    styles.traitFill, 
                    { width: `${(user?.personalityProfile?.openness || 0) * 20}%` }
                  ]} 
                />
              </View>
              <Text style={styles.traitScore}>{user?.personalityProfile?.openness || 0}/5</Text>
            </View>
            
            <View style={styles.traitRow}>
              <Text style={styles.traitLabel}>Conscientiousness</Text>
              <View style={styles.traitBar}>
                <View 
                  style={[
                    styles.traitFill, 
                    { width: `${(user?.personalityProfile?.conscientiousness || 0) * 20}%` }
                  ]} 
                />
              </View>
              <Text style={styles.traitScore}>{user?.personalityProfile?.conscientiousness || 0}/5</Text>
            </View>
            
            <View style={styles.traitRow}>
              <Text style={styles.traitLabel}>Extraversion</Text>
              <View style={styles.traitBar}>
                <View 
                  style={[
                    styles.traitFill, 
                    { width: `${(user?.personalityProfile?.extraversion || 0) * 20}%` }
                  ]} 
                />
              </View>
              <Text style={styles.traitScore}>{user?.personalityProfile?.extraversion || 0}/5</Text>
            </View>
            
            <View style={styles.traitRow}>
              <Text style={styles.traitLabel}>Agreeableness</Text>
              <View style={styles.traitBar}>
                <View 
                  style={[
                    styles.traitFill, 
                    { width: `${(user?.personalityProfile?.agreeableness || 0) * 20}%` }
                  ]} 
                />
              </View>
              <Text style={styles.traitScore}>{user?.personalityProfile?.agreeableness || 0}/5</Text>
            </View>
            
            <View style={styles.traitRow}>
              <Text style={styles.traitLabel}>Neuroticism</Text>
              <View style={styles.traitBar}>
                <View 
                  style={[
                    styles.traitFill, 
                    { width: `${(user?.personalityProfile?.neuroticism || 0) * 20}%` }
                  ]} 
                />
              </View>
              <Text style={styles.traitScore}>{user?.personalityProfile?.neuroticism || 0}/5</Text>
            </View>
          </View>

          <View style={styles.socialLinksCard}>
            <Text style={styles.cardTitle}>Social Links</Text>
            
            <TouchableOpacity style={styles.socialLink}>
              <Text style={styles.socialLinkText}>LinkedIn Profile</Text>
              <Text style={styles.socialLinkArrow}>→</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.socialLink}>
              <Text style={styles.socialLinkText}>Instagram</Text>
              <Text style={styles.socialLinkArrow}>→</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.compatibilityButton}
            onPress={handleViewCompatibility}
          >
            <Text style={styles.compatibilityButtonText}>View Compatibility Report</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.chatButton}
            onPress={handleStartChat}
          >
            <Text style={styles.chatButtonText}>Start Chat</Text>
          </TouchableOpacity>
        </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 20,
  },
  backButton: {
    paddingVertical: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: 'white',
    fontWeight: '500',
  },
  headerTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
    textAlign: 'center',
  },
  headerSpacer: {
    width: 60,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 24,
  },
  profileCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  userUsername: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 16,
  },
  compatibilityBadge: {
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  compatibilityText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6366f1',
  },
  personalityCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
    marginBottom: 16,
  },
  traitsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  traitChip: {
    backgroundColor: 'white',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  traitChipText: {
    fontSize: 12,
    color: '#6366f1',
    fontWeight: '500',
  },
  interestsCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  interestSection: {
    marginBottom: 16,
  },
  interestCategory: {
    fontSize: 16,
    fontWeight: '500',
    color: 'white',
    marginBottom: 8,
  },
  interestTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestTag: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  interestTagText: {
    fontSize: 12,
    color: 'white',
  },
  bigFiveCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  traitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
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
    marginHorizontal: 12,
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
  socialLinksCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  socialLink: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  socialLinkText: {
    fontSize: 16,
    color: 'white',
  },
  socialLinkArrow: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingBottom: 20,
    gap: 12,
  },
  compatibilityButton: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  compatibilityButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: 'white',
  },
  chatButton: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  chatButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6366f1',
  },
});

export default UserProfileScreen;
