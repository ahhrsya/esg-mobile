import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from './src/theme/colors';

// Screens imports will be added down
import { SplashScreen } from './src/screens/splash/SplashScreen';
import { OnboardingWhy } from './src/screens/onboarding/OnboardingWhy';
import { OnboardingSetup } from './src/screens/onboarding/OnboardingSetup';
import { HomeScreen } from './src/screens/home/HomeScreen';
import { QuickLogScreen } from './src/screens/log/QuickLogScreen';
import { CategorySelector } from './src/screens/log/CategorySelector';
import { EnergyForm } from './src/screens/log/EnergyForm';
import { TravelForm } from './src/screens/log/TravelForm';
import { WasteForm } from './src/screens/log/WasteForm';
import { SubmissionConfirmation } from './src/screens/log/SubmissionConfirmation';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const LogStack = createNativeStackNavigator();

// Temporary placeholders for missing tabs
const Placeholder = ({ route }: any) => (
  <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
    <Text>{route.name}</Text>
  </View>
);

function LogNavigator() {
  return (
    <LogStack.Navigator screenOptions={{ headerShown: false }}>
      <LogStack.Screen name="QuickLog" component={QuickLogScreen} />
      <LogStack.Screen name="CategorySelector" component={CategorySelector} />
      <LogStack.Screen name="EnergyForm" component={EnergyForm} />
      <LogStack.Screen name="TravelForm" component={TravelForm} />
      <LogStack.Screen name="WasteForm" component={WasteForm} />
    </LogStack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.brandGreen,
        tabBarInactiveTintColor: colors.gray400,
        tabBarStyle: {
          height: 64,
          paddingBottom: 8,
          borderTopWidth: 1,
          borderTopColor: colors.gray200,
          backgroundColor: colors.bgWhite,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'help-circle';
          if (route.name === 'Home') iconName = 'home-outline';
          else if (route.name === 'Targets') iconName = 'locate-outline';
          else if (route.name === 'Offsets') iconName = 'leaf-outline';
          else if (route.name === 'Profile') iconName = 'person-outline';

          if (route.name === 'Log') {
            return (
              <View style={{
                position: 'absolute',
                top: -16,
                backgroundColor: colors.brandGreen,
                width: 56,
                height: 56,
                borderRadius: 28,
                justifyContent: 'center',
                alignItems: 'center',
                flex: undefined,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.15,
                shadowRadius: 8,
                elevation: 5,
              }}>
                <Ionicons name="add" size={32} color={colors.bgWhite} />
              </View>
            );
          }

          return <Ionicons name={iconName} size={24} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Log" component={LogNavigator} options={{ tabBarLabel: () => null }} />
      <Tab.Screen name="Targets" component={Placeholder} />
      <Tab.Screen name="Offsets" component={Placeholder} />
      <Tab.Screen name="Profile" component={Placeholder} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <View style={styles.webContainer}>
      <View style={styles.mobileFrame}>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="OnboardingWhy" component={OnboardingWhy} />
            <Stack.Screen name="OnboardingSetup" component={OnboardingSetup} />
            <Stack.Screen name="MainTabs" component={MainTabs} />
            <Stack.Screen 
              name="SubmissionConfirmation" 
              component={SubmissionConfirmation} 
              options={{ presentation: 'modal' }} 
            />
          </Stack.Navigator>
        </NavigationContainer>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  webContainer: {
    flex: 1,
    backgroundColor: Platform.OS === 'web' ? '#F3F4F6' : '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileFrame: {
    flex: 1,
    width: '100%',
    maxWidth: Platform.OS === 'web' ? 480 : '100%',
    backgroundColor: '#FFFFFF',
    maxHeight: Platform.OS === 'web' ? 900 : '100%',
    overflow: 'hidden',
    ...(Platform.OS === 'web' && {
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
      marginVertical: Platform.OS === 'web' ? 20 : 0,
      borderRadius: Platform.OS === 'web' ? 32 : 0,
    } as any),
  }
});
