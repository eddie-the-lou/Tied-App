import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { useUser, TieRequest } from '../context/UserContext';
import LinearGradient from 'react-native-linear-gradient';

const SuggestedTiesScreen: React.FC = () => {
  const { user, tieRequests, addTieResponse, calculateCompatibility } = useUser();
  const [filteredRequests, setFilteredRequests] = useState<TieRequest[]>([]);

  useEffect(() => {
    // Filter requests based on user's interests and compatibility
    if (user && tieRequests.length > 0) {
      const relevantRequests = tieRequests.filter(request => {
        // Check if request is still active (not expired)
        if (new Date() > new Date(request.expiresAt)) {
          return false;
        }

        // Check if user has already responded to this request
        // This would be implemented with actual data
        return true;
      });

      // Sort by compatibility score (mock implementation)
      const sortedRequests = relevantRequests.sort((a, b) => {
        // Mock compatibility calculation
        return Math.random() - 0.5;
      });

      setFilteredRequests(sortedRequests);
    }
  }, [user, tieRequests]);

  const handleViewProfile = (request: TieRequest) => {
    // Navigate to user profile with compatibility report
    // This would be implemented with navigation
    Alert.alert('Profile', `Viewing profile for ${request.userName}`);
  };

  const handleDecline = (requestId: string) => {
    setFilteredRequests(prev => prev.filter(req => req.id !== requestId));
    Alert.alert('Declined', 'Request declined');
  };

  const handleStartTalking = (request: TieRequest) => {
    // Add response and navigate to chat
    const response = {
      id: Date.now().toString(),
      tieRequestId: request.id,
      responderId: user?.id || '',
      responderName: user?.name || '',
      responderProfilePicture: user?.profilePicture,
      status: 'accepted' as const,
      createdAt: new Date(),
    };

    addTieResponse(response);
    Alert.alert('Success', `Started conversation with ${request.userName}`);
  };

  const renderTieRequest = (request: TieRequest) => (
    <View key={request.id} style={styles.requestCard}>
      <View style={styles.requestHeader}>
        <Image
          source={{ uri: request.userProfilePicture || 'https://via.placeholder.com/50' }}
          style={styles.profileImage}
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{request.userName}</Text>
          <Text style={styles.requestText}>{request.request}</Text>
        </View>
      </View>

      <View style={styles.requestDetails}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Category:</Text>
          <Text style={styles.detailValue}>{request.category}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Frequency:</Text>
          <Text style={styles.detailValue}>{request.details.cadence}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Time:</Text>
          <Text style={styles.detailValue}>{request.details.timeOfDay}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Location:</Text>
          <Text style={styles.detailValue}>{request.details.location}</Text>
        </View>
      </View>

      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.actionButton, styles.profileButton]}
          onPress={() => handleViewProfile(request)}
        >
          <Text style={styles.profileButtonText}>View Profile</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.actionButton, styles.declineButton]}
          onPress={() => handleDecline(request.id)}
        >
          <Text style={styles.declineButtonText}>Decline</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.actionButton, styles.acceptButton]}
          onPress={() => handleStartTalking(request)}
        >
          <Text style={styles.acceptButtonText}>Start Talking</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateEmoji}>🔍</Text>
      <Text style={styles.emptyStateTitle}>No Suggested Ties Yet</Text>
      <Text style={styles.emptyStateText}>
        Check back later for personalized connection requests based on your interests and personality!
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#6366f1', '#8b5cf6', '#a855f7']}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Suggested Ties</Text>
          <Text style={styles.subtitle}>
            People looking for connections like you
          </Text>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {filteredRequests.length > 0 ? (
            filteredRequests.map(renderTieRequest)
          ) : (
            renderEmptyState()
          )}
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
  requestCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  requestHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    marginBottom: 4,
  },
  requestText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 20,
  },
  requestDetails: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  detailLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    width: 80,
  },
  detailValue: {
    fontSize: 14,
    color: 'white',
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  profileButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  profileButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  declineButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
  },
  declineButtonText: {
    color: '#fca5a5',
    fontSize: 14,
    fontWeight: '500',
  },
  acceptButton: {
    backgroundColor: 'white',
  },
  acceptButtonText: {
    color: '#6366f1',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
});

export default SuggestedTiesScreen;
