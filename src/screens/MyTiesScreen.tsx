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
import { useUser, TieResponse } from '../context/UserContext';
import LinearGradient from 'react-native-linear-gradient';

const MyTiesScreen: React.FC = () => {
  const { user, tieResponses, tieRequests } = useUser();
  const [activeTab, setActiveTab] = useState<'responses' | 'sent' | 'suggestions'>('responses');
  const [myResponses, setMyResponses] = useState<TieResponse[]>([]);
  const [mySentRequests, setMySentRequests] = useState<any[]>([]);

  useEffect(() => {
    // Filter responses to user's tie requests
    if (user && tieResponses.length > 0) {
      const userResponses = tieResponses.filter(response => {
        const request = tieRequests.find(req => req.id === response.tieRequestId);
        return request?.userId === user.id;
      });
      setMyResponses(userResponses);
    }

    // Filter user's sent requests
    if (user && tieRequests.length > 0) {
      const sentRequests = tieRequests.filter(request => request.userId === user.id);
      setMySentRequests(sentRequests);
    }
  }, [user, tieResponses, tieRequests]);

  const handleAcceptResponse = (responseId: string) => {
    setMyResponses(prev => 
      prev.map(response => 
        response.id === responseId 
          ? { ...response, status: 'accepted' as const }
          : response
      )
    );
    Alert.alert('Accepted', 'You can now start chatting!');
  };

  const handleDeclineResponse = (responseId: string) => {
    setMyResponses(prev => 
      prev.map(response => 
        response.id === responseId 
          ? { ...response, status: 'declined' as const }
          : response
      )
    );
    Alert.alert('Declined', 'Response declined');
  };

  const handleInviteFriends = () => {
    Alert.alert('Invite Friends', 'This would open your contacts to invite friends to Tied!');
  };

  const handleConnectWithSuggested = () => {
    Alert.alert('Connect', 'This would show suggested connections based on compatibility!');
  };

  const renderResponseCard = (response: TieResponse) => (
    <View key={response.id} style={styles.responseCard}>
      <View style={styles.responseHeader}>
        <Image
          source={{ uri: response.responderProfilePicture || 'https://via.placeholder.com/50' }}
          style={styles.profileImage}
        />
        <View style={styles.responseInfo}>
          <Text style={styles.responderName}>{response.responderName}</Text>
          <Text style={styles.responseStatus}>
            Responded to your Tie request
          </Text>
          <Text style={styles.responseDate}>
            {new Date(response.createdAt).toLocaleDateString()}
          </Text>
        </View>
      </View>

      {response.status === 'pending' && (
        <View style={styles.responseActions}>
          <TouchableOpacity
            style={[styles.actionButton, styles.declineButton]}
            onPress={() => handleDeclineResponse(response.id)}
          >
            <Text style={styles.declineButtonText}>Decline</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.acceptButton]}
            onPress={() => handleAcceptResponse(response.id)}
          >
            <Text style={styles.acceptButtonText}>Accept</Text>
          </TouchableOpacity>
        </View>
      )}

      {response.status === 'accepted' && (
        <View style={styles.acceptedStatus}>
          <Text style={styles.acceptedText}>✓ Accepted - Ready to chat!</Text>
        </View>
      )}

      {response.status === 'declined' && (
        <View style={styles.declinedStatus}>
          <Text style={styles.declinedText}>✗ Declined</Text>
        </View>
      )}
    </View>
  );

  const renderSentRequestCard = (request: any) => (
    <View key={request.id} style={styles.requestCard}>
      <View style={styles.requestHeader}>
        <Text style={styles.requestTitle}>Your Tie Request</Text>
        <Text style={styles.requestDate}>
          {new Date(request.createdAt).toLocaleDateString()}
        </Text>
      </View>
      <Text style={styles.requestText}>{request.request}</Text>
      <View style={styles.requestStatus}>
        <Text style={styles.statusText}>
          {new Date() > new Date(request.expiresAt) ? 'Expired' : 'Active'}
        </Text>
        <Text style={styles.responsesCount}>
          {myResponses.filter(r => r.tieRequestId === request.id).length} responses
        </Text>
      </View>
    </View>
  );

  const renderSuggestions = () => (
    <View style={styles.suggestionsContainer}>
      <View style={styles.suggestionCard}>
        <Text style={styles.suggestionEmoji}>👥</Text>
        <Text style={styles.suggestionTitle}>Invite Your Friends</Text>
        <Text style={styles.suggestionText}>
          Invite friends from your contacts to join Tied and see your compatibility!
        </Text>
        <TouchableOpacity
          style={styles.suggestionButton}
          onPress={handleInviteFriends}
        >
          <Text style={styles.suggestionButtonText}>Invite Friends</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.suggestionCard}>
        <Text style={styles.suggestionEmoji}>💫</Text>
        <Text style={styles.suggestionTitle}>Connect with Suggested Ties</Text>
        <Text style={styles.suggestionText}>
          Discover people with high compatibility scores based on your personality and interests.
        </Text>
        <TouchableOpacity
          style={styles.suggestionButton}
          onPress={handleConnectWithSuggested}
        >
          <Text style={styles.suggestionButtonText}>Find Matches</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'responses':
        return (
          <ScrollView style={styles.tabContent} showsVerticalScrollIndicator={false}>
            {myResponses.length > 0 ? (
              myResponses.map(renderResponseCard)
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateEmoji}>📬</Text>
                <Text style={styles.emptyStateTitle}>No Responses Yet</Text>
                <Text style={styles.emptyStateText}>
                  When people respond to your Tie requests, they'll appear here.
                </Text>
              </View>
            )}
          </ScrollView>
        );
      case 'sent':
        return (
          <ScrollView style={styles.tabContent} showsVerticalScrollIndicator={false}>
            {mySentRequests.length > 0 ? (
              mySentRequests.map(renderSentRequestCard)
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateEmoji}>📤</Text>
                <Text style={styles.emptyStateTitle}>No Sent Requests</Text>
                <Text style={styles.emptyStateText}>
                  Your Tie requests will appear here once you send them.
                </Text>
              </View>
            )}
          </ScrollView>
        );
      case 'suggestions':
        return (
          <ScrollView style={styles.tabContent} showsVerticalScrollIndicator={false}>
            {renderSuggestions()}
          </ScrollView>
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#6366f1', '#8b5cf6', '#a855f7']}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <Text style={styles.title}>My Ties</Text>
          <Text style={styles.subtitle}>
            Manage your connections and discover new ones
          </Text>
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'responses' && styles.activeTab]}
            onPress={() => setActiveTab('responses')}
          >
            <Text style={[styles.tabText, activeTab === 'responses' && styles.activeTabText]}>
              Responses ({myResponses.length})
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.tab, activeTab === 'sent' && styles.activeTab]}
            onPress={() => setActiveTab('sent')}
          >
            <Text style={[styles.tabText, activeTab === 'sent' && styles.activeTabText]}>
              Sent ({mySentRequests.length})
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.tab, activeTab === 'suggestions' && styles.activeTab]}
            onPress={() => setActiveTab('suggestions')}
          >
            <Text style={[styles.tabText, activeTab === 'suggestions' && styles.activeTabText]}>
              Suggestions
            </Text>
          </TouchableOpacity>
        </View>

        {renderTabContent()}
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
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'rgba(255, 255, 255, 0.2)',
  },
  activeTab: {
    borderBottomColor: 'white',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.7)',
  },
  activeTabText: {
    color: 'white',
    fontWeight: '600',
  },
  tabContent: {
    flex: 1,
    paddingHorizontal: 24,
  },
  responseCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  responseHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  responseInfo: {
    flex: 1,
  },
  responderName: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    marginBottom: 4,
  },
  responseStatus: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 2,
  },
  responseDate: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  responseActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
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
  acceptedStatus: {
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  acceptedText: {
    color: '#86efac',
    fontSize: 14,
    fontWeight: '500',
  },
  declinedStatus: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  declinedText: {
    color: '#fca5a5',
    fontSize: 14,
    fontWeight: '500',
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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  requestTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
  requestDate: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  requestText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 12,
    lineHeight: 20,
  },
  requestStatus: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  responsesCount: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  suggestionsContainer: {
    gap: 16,
  },
  suggestionCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  suggestionEmoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  suggestionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
    marginBottom: 8,
    textAlign: 'center',
  },
  suggestionText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 20,
  },
  suggestionButton: {
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  suggestionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6366f1',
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

export default MyTiesScreen;
