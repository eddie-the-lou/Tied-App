import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface CompatibilityReportScreenProps {
  navigation: any;
  route: any;
}

const CompatibilityReportScreen: React.FC<CompatibilityReportScreenProps> = ({ navigation, route }) => {
  const { user, compatibilityScore } = route.params || {};

  const getCompatibilityLevel = (score: number) => {
    if (score >= 90) return { level: 'Excellent', color: '#10b981', emoji: '💫' };
    if (score >= 80) return { level: 'Great', color: '#3b82f6', emoji: '✨' };
    if (score >= 70) return { level: 'Good', color: '#8b5cf6', emoji: '👍' };
    if (score >= 60) return { level: 'Fair', color: '#f59e0b', emoji: '👌' };
    return { level: 'Poor', color: '#ef4444', emoji: '😕' };
  };

  const compatibility = getCompatibilityLevel(compatibilityScore || 85);

  const renderCompatibilityInsights = () => (
    <View style={styles.insightsCard}>
      <Text style={styles.cardTitle}>Compatibility Insights</Text>
      
      <View style={styles.insightItem}>
        <Text style={styles.insightEmoji}>🎯</Text>
        <View style={styles.insightContent}>
          <Text style={styles.insightTitle}>Shared Values</Text>
          <Text style={styles.insightText}>
            You both value creativity and personal growth, making you great partners for exploring new experiences together.
          </Text>
        </View>
      </View>

      <View style={styles.insightItem}>
        <Text style={styles.insightEmoji}>⚖️</Text>
        <View style={styles.insightContent}>
          <Text style={styles.insightTitle}>Complementary Traits</Text>
          <Text style={styles.insightText}>
            Your organized nature balances their spontaneous side, creating a harmonious dynamic.
          </Text>
        </View>
      </View>

      <View style={styles.insightItem}>
        <Text style={styles.insightEmoji}>🤝</Text>
        <View style={styles.insightContent}>
          <Text style={styles.insightTitle}>Communication Style</Text>
          <Text style={styles.insightText}>
            Both of you prefer direct communication and appreciate honesty in relationships.
          </Text>
        </View>
      </View>
    </View>
  );

  const renderPersonalityComparison = () => (
    <View style={styles.comparisonCard}>
      <Text style={styles.cardTitle}>Personality Comparison</Text>
      
      <View style={styles.comparisonRow}>
        <Text style={styles.comparisonLabel}>Openness</Text>
        <View style={styles.comparisonBars}>
          <View style={styles.comparisonBar}>
            <View 
              style={[
                styles.comparisonFill, 
                { width: '80%', backgroundColor: '#6366f1' }
              ]} 
            />
          </View>
          <View style={styles.comparisonBar}>
            <View 
              style={[
                styles.comparisonFill, 
                { width: '75%', backgroundColor: '#8b5cf6' }
              ]} 
            />
          </View>
        </View>
      </View>

      <View style={styles.comparisonRow}>
        <Text style={styles.comparisonLabel}>Conscientiousness</Text>
        <View style={styles.comparisonBars}>
          <View style={styles.comparisonBar}>
            <View 
              style={[
                styles.comparisonFill, 
                { width: '90%', backgroundColor: '#6366f1' }
              ]} 
            />
          </View>
          <View style={styles.comparisonBar}>
            <View 
              style={[
                styles.comparisonFill, 
                { width: '85%', backgroundColor: '#8b5cf6' }
              ]} 
            />
          </View>
        </View>
      </View>

      <View style={styles.comparisonRow}>
        <Text style={styles.comparisonLabel}>Extraversion</Text>
        <View style={styles.comparisonBars}>
          <View style={styles.comparisonBar}>
            <View 
              style={[
                styles.comparisonFill, 
                { width: '60%', backgroundColor: '#6366f1' }
              ]} 
            />
          </View>
          <View style={styles.comparisonBar}>
            <View 
              style={[
                styles.comparisonFill, 
                { width: '70%', backgroundColor: '#8b5cf6' }
              ]} 
            />
          </View>
        </View>
      </View>

      <View style={styles.comparisonRow}>
        <Text style={styles.comparisonLabel}>Agreeableness</Text>
        <View style={styles.comparisonBars}>
          <View style={styles.comparisonBar}>
            <View 
              style={[
                styles.comparisonFill, 
                { width: '85%', backgroundColor: '#6366f1' }
              ]} 
            />
          </View>
          <View style={styles.comparisonBar}>
            <View 
              style={[
                styles.comparisonFill, 
                { width: '80%', backgroundColor: '#8b5cf6' }
              ]} 
            />
          </View>
        </View>
      </View>

      <View style={styles.comparisonRow}>
        <Text style={styles.comparisonLabel}>Neuroticism</Text>
        <View style={styles.comparisonBars}>
          <View style={styles.comparisonBar}>
            <View 
              style={[
                styles.comparisonFill, 
                { width: '30%', backgroundColor: '#6366f1' }
              ]} 
            />
          </View>
          <View style={styles.comparisonBar}>
            <View 
              style={[
                styles.comparisonFill, 
                { width: '35%', backgroundColor: '#8b5cf6' }
              ]} 
            />
          </View>
        </View>
      </View>

      <View style={styles.comparisonLegend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#6366f1' }]} />
          <Text style={styles.legendText}>You</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#8b5cf6' }]} />
          <Text style={styles.legendText}>{user?.name}</Text>
        </View>
      </View>
    </View>
  );

  const renderRecommendations = () => (
    <View style={styles.recommendationsCard}>
      <Text style={styles.cardTitle}>Relationship Recommendations</Text>
      
      <View style={styles.recommendationItem}>
        <Text style={styles.recommendationEmoji}>🎨</Text>
        <View style={styles.recommendationContent}>
          <Text style={styles.recommendationTitle}>Creative Activities</Text>
          <Text style={styles.recommendationText}>
            Try art galleries, cooking classes, or creative workshops together.
          </Text>
        </View>
      </View>

      <View style={styles.recommendationItem}>
        <Text style={styles.recommendationEmoji}>🏃‍♀️</Text>
        <View style={styles.recommendationContent}>
          <Text style={styles.recommendationTitle}>Fitness Partners</Text>
          <Text style={styles.recommendationText}>
            Both enjoy staying active - consider gym sessions or outdoor activities.
          </Text>
        </View>
      </View>

      <View style={styles.recommendationItem}>
        <Text style={styles.recommendationEmoji}>☕</Text>
        <View style={styles.recommendationContent}>
          <Text style={styles.recommendationTitle}>Deep Conversations</Text>
          <Text style={styles.recommendationText}>
            Coffee dates and meaningful discussions will strengthen your bond.
          </Text>
        </View>
      </View>
    </View>
  );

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
          <Text style={styles.headerTitle}>Compatibility Report</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.scoreCard}>
            <Text style={styles.scoreEmoji}>{compatibility.emoji}</Text>
            <Text style={styles.scoreNumber}>{compatibilityScore || 85}%</Text>
            <Text style={styles.scoreLevel}>{compatibility.level} Match</Text>
            <Text style={styles.scoreDescription}>
              You and {user?.name} have strong compatibility based on personality traits and shared interests.
            </Text>
          </View>

          {renderCompatibilityInsights()}
          {renderPersonalityComparison()}
          {renderRecommendations()}
        </ScrollView>

        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.chatButton}
            onPress={() => {
              // Navigate to chat
              Alert.alert('Start Chat', 'This would open the chat screen');
            }}
          >
            <Text style={styles.chatButtonText}>Start Chatting</Text>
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
  scoreCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  scoreEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  scoreNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  scoreLevel: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
    marginBottom: 16,
  },
  scoreDescription: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    lineHeight: 24,
  },
  insightsCard: {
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
  insightItem: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  insightEmoji: {
    fontSize: 24,
    marginRight: 12,
    marginTop: 2,
  },
  insightContent: {
    flex: 1,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginBottom: 4,
  },
  insightText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 20,
  },
  comparisonCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  comparisonRow: {
    marginBottom: 16,
  },
  comparisonLabel: {
    fontSize: 14,
    color: 'white',
    fontWeight: '500',
    marginBottom: 8,
  },
  comparisonBars: {
    gap: 4,
  },
  comparisonBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  comparisonFill: {
    height: '100%',
    borderRadius: 4,
  },
  comparisonLegend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    marginTop: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 14,
    color: 'white',
  },
  recommendationsCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  recommendationItem: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  recommendationEmoji: {
    fontSize: 24,
    marginRight: 12,
    marginTop: 2,
  },
  recommendationContent: {
    flex: 1,
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginBottom: 4,
  },
  recommendationText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 20,
  },
  actionButtons: {
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  chatButton: {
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

export default CompatibilityReportScreen;
