import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MusicPlayerScreen from './screens/MusicPlayerScreen';
import LoginScreen from './screens/Auth/LoginScreen';
import RegisterScreen from './screens/Auth/RegisterScreen';
import OtpVerifyScreen from './screens/Auth/OtpVerifyScreen';
import AlbumList from './screens/AlbumList';
import CategoryScreen from './screens/CategoryScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen
          name="Player"
          options={{
            headerShown: false,
            presentation: 'modal',
            animation: 'slide_from_bottom',
          }}
          component={MusicPlayerScreen}
        />
        <Stack.Screen name="Verify" component={OtpVerifyScreen} />
        <Stack.Screen name="AlbumList" component={AlbumList} />
        <Stack.Screen name='Category' component={CategoryScreen}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
