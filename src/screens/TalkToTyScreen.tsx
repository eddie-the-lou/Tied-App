import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useUser } from '../context/UserContext';
import LinearGradient from 'react-native-linear-gradient';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const TalkToTyScreen: React.FC = () => {
  const { user } = useUser();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: `Hi ${user?.name || 'there'}! I'm Ty, your AI advisor. I know about your personality profile and interests, so I can help you with relationship advice, social connections, and navigating Tied. What would you like to talk about?`,
      isUser: false,
      timestamp: new Date(),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    // Scroll to bottom when new messages are added
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages]);

  const generateTyResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // Personality-based responses
    if (message.includes('personality') || message.includes('traits')) {
      const traits = user?.personalityProfile?.traits || [];
      return `Based on your personality profile, you're ${traits.join(', ').toLowerCase()}. This means you're likely to connect well with people who share similar values and complementary traits. Would you like me to explain how this affects your relationships?`;
    }
    
    if (message.includes('compatibility') || message.includes('match')) {
      return `Your compatibility is calculated based on your Big Five personality traits and shared interests. With your current profile, you're most compatible with people who have similar openness and conscientiousness scores, but complementary extraversion levels. Want to know more about finding your ideal matches?`;
    }
    
    if (message.includes('tie') || message.includes('request')) {
      return `When creating a Tie request, be specific about what you're looking for. Based on your interests in ${user?.interests.hobbyCategories.join(', ')}, try mentioning specific activities. For example, instead of "gym buddy," try "looking for someone to do morning yoga with 3x a week." This attracts more compatible people!`;
    }
    
    if (message.includes('social') || message.includes('anxious') || message.includes('nervous')) {
      return `Social anxiety is common, especially when meeting new people. Remember that everyone on Tied is looking for connections too! Start with low-pressure activities like coffee or study sessions. Your personality profile shows you're ${user?.personalityProfile?.traits.includes('Calm') ? 'calm and resilient' : 'thoughtful and considerate'}, which are great qualities for building relationships.`;
    }
    
    if (message.includes('dating') || message.includes('relationship')) {
      return `Dating through Tied is different because you already know you're compatible! Your shared interests in ${user?.interests.datingCategories.join(', ')} provide natural conversation starters. Focus on activities that align with both your personalities - if you're both high in openness, try creative dates like art galleries or cooking classes.`;
    }
    
    if (message.includes('friend') || message.includes('friendship')) {
      return `Building friendships on Tied is easier because you're matched based on compatibility. Your interests in ${user?.interests.hobbyCategories.join(', ')} are great starting points. Try suggesting specific activities rather than vague "hanging out" - people respond better to concrete plans like "weekly hiking" or "coffee study sessions."`;
    }
    
    if (message.includes('help') || message.includes('advice')) {
      return `I'm here to help with anything related to relationships, social connections, or using Tied effectively! I can help you:
      
• Understand your personality and how it affects relationships
• Craft better Tie requests
• Navigate social situations
• Build meaningful connections
• Overcome social challenges

What specific area would you like to explore?`;
    }
    
    if (message.includes('thank') || message.includes('thanks')) {
      return `You're welcome! I'm always here to help you navigate relationships and social connections. Feel free to ask me anything about your personality, compatibility, or how to make the most of Tied. What else can I help you with?`;
    }
    
    // Default responses based on personality
    const personalityTraits = user?.personalityProfile?.traits || [];
    if (personalityTraits.includes('Creative')) {
      return `That's an interesting question! As someone who's creative and open-minded, you might want to explore unconventional approaches to relationships. Have you considered how your creative side could help you connect with others? Maybe through shared artistic interests or innovative ways of meeting people?`;
    }
    
    if (personalityTraits.includes('Social')) {
      return `Great question! Since you're naturally social and outgoing, you probably find it easy to connect with people. The key is finding those deeper, more meaningful connections. What specific aspect of building relationships would you like to explore?`;
    }
    
    return `That's a thoughtful question! Based on your personality profile, I can see you're someone who thinks deeply about relationships. Could you tell me more about what you're looking for? Are you interested in friendship, dating, or professional connections? I'm here to help you navigate whatever social challenge you're facing.`;
  };

  const handleSendMessage = () => {
    if (inputText.trim() === '') return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText.trim(),
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate Ty typing
    setTimeout(() => {
      const tyResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateTyResponse(inputText),
        isUser: false,
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, tyResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const renderMessage = (message: Message) => (
    <View
      key={message.id}
      style={[
        styles.messageContainer,
        message.isUser ? styles.userMessage : styles.tyMessage
      ]}
    >
      <View style={[
        styles.messageBubble,
        message.isUser ? styles.userBubble : styles.tyBubble
      ]}>
        <Text style={[
          styles.messageText,
          message.isUser ? styles.userMessageText : styles.tyMessageText
        ]}>
          {message.text}
        </Text>
        <Text style={[
          styles.messageTime,
          message.isUser ? styles.userMessageTime : styles.tyMessageTime
        ]}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Text>
      </View>
    </View>
  );

  const renderTypingIndicator = () => (
    <View style={[styles.messageContainer, styles.tyMessage]}>
      <View style={[styles.messageBubble, styles.tyBubble]}>
        <View style={styles.typingIndicator}>
          <View style={styles.typingDot} />
          <View style={styles.typingDot} />
          <View style={styles.typingDot} />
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
          <Text style={styles.title}>Talk to Ty</Text>
          <Text style={styles.subtitle}>
            Your AI advisor for relationships and social connections
          </Text>
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.chatContainer}
        >
          <ScrollView
            ref={scrollViewRef}
            style={styles.messagesContainer}
            showsVerticalScrollIndicator={false}
          >
            {messages.map(renderMessage)}
            {isTyping && renderTypingIndicator()}
          </ScrollView>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.textInput}
              value={inputText}
              onChangeText={setInputText}
              placeholder="Ask Ty anything about relationships..."
              placeholderTextColor="rgba(255, 255, 255, 0.6)"
              multiline
              maxLength={500}
            />
            <TouchableOpacity
              style={[styles.sendButton, inputText.trim() === '' && styles.sendButtonDisabled]}
              onPress={handleSendMessage}
              disabled={inputText.trim() === ''}
            >
              <Text style={styles.sendButtonText}>Send</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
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
  chatContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  messagesContainer: {
    flex: 1,
    paddingBottom: 20,
  },
  messageContainer: {
    marginBottom: 16,
  },
  userMessage: {
    alignItems: 'flex-end',
  },
  tyMessage: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
  },
  userBubble: {
    backgroundColor: 'white',
    borderBottomRightRadius: 4,
  },
  tyBubble: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 4,
  },
  userMessageText: {
    color: '#6366f1',
  },
  tyMessageText: {
    color: 'white',
  },
  messageTime: {
    fontSize: 12,
  },
  userMessageTime: {
    color: 'rgba(99, 102, 241, 0.6)',
  },
  tyMessageTime: {
    color: 'rgba(255, 255, 255, 0.6)',
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingVertical: 16,
    gap: 12,
  },
  textInput: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: 'white',
    maxHeight: 100,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  sendButton: {
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  sendButtonDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  sendButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6366f1',
  },
});

export default TalkToTyScreen;
