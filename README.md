# Tied - Social Networking App

Tied is a social networking mobile app that connects users based on compatibility and shared interests. The app uses science-based personality analysis to help users find meaningful connections for friendship, dating, and collaboration.

## Features

### Core Functionality
- **Personality Quiz**: Science-based Big Five personality assessment
- **Compatibility Matching**: AI-powered compatibility scoring based on personality traits and interests
- **Tie Requests**: Users can send specific requests for connections (friends, dates, collaborators)
- **Real-time Matching**: 2-hour window for responses with instant compatibility reports
- **AI Advisor**: "Talk to Ty" chatbot for relationship advice and social guidance

### Main Screens
1. **Suggested Ties**: Feed of relevant connection requests from other users
2. **Today's Tie**: Daily connection request creation with guided interaction model
3. **My Ties**: Hub for managing responses and discovering new connections
4. **Talk to Ty**: AI advisor chatbot with user context
5. **Profile**: Comprehensive user profile with personality insights

### Interaction Model
The app features a sophisticated 3-step interaction model for creating Tie requests:

1. **Category Selection**: Choose from dates, friends, or collaborators
2. **Refinement**: Select specific interests and preferences with chips
3. **Details**: Set cadence, time-of-day, and location preferences

## Technology Stack

- **React Native**: Cross-platform mobile development
- **TypeScript**: Type-safe development
- **React Navigation**: Screen navigation and routing
- **AsyncStorage**: Local data persistence
- **Linear Gradient**: Beautiful UI gradients
- **Vector Icons**: Consistent iconography

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- React Native CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd TiedV0
```

2. Install dependencies:
```bash
npm install
```

3. For iOS:
```bash
cd ios && pod install && cd ..
npm run ios
```

4. For Android:
```bash
npm run android
```

## Project Structure

```
src/
├── context/
│   └── UserContext.tsx          # Global state management
├── screens/
│   ├── OnboardingScreen.tsx     # User registration and setup
│   ├── PersonalityQuizScreen.tsx # Personality assessment
│   ├── PersonalityReportScreen.tsx # Results presentation
│   ├── SuggestedTiesScreen.tsx   # Connection requests feed
│   ├── TodaysTieScreen.tsx      # Daily connection creation
│   ├── MyTiesScreen.tsx         # Connection management
│   ├── TalkToTyScreen.tsx       # AI advisor chatbot
│   ├── ProfileScreen.tsx        # User profile management
│   ├── UserProfileScreen.tsx    # Other user profiles
│   └── CompatibilityReportScreen.tsx # Compatibility analysis
└── components/                   # Reusable UI components
```

## Key Features Implementation

### Personality Analysis
- Big Five personality assessment (Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism)
- Trait-based compatibility scoring
- Personalized insights and recommendations

### Compatibility System
- Multi-factor compatibility calculation
- Interest overlap analysis
- Personality trait comparison
- Visual compatibility reports

### AI Integration
- Context-aware chatbot responses
- Personality-based advice generation
- Relationship guidance and social tips

## Future Enhancements

- **Instant Search**: AI-powered automatic matching
- **Real-time Messaging**: In-app chat system
- **Push Notifications**: Real-time request alerts
- **Social Integration**: LinkedIn and Instagram connections
- **Advanced Analytics**: Detailed compatibility insights
- **Group Connections**: Multi-person connection requests

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
