import LoginScreen from '../screens/Auth/LoginScreen';
import OtpVerifyScreen from '../screens/Auth/OtpVerifyScreen';
import RegisterScreen from '../screens/Auth/RegisterScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

const AuthStack = ({setUserToken}) => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login">
        {props => <LoginScreen {...props} setUserToken={setUserToken} />}
      </Stack.Screen>
      <Stack.Screen name="Register">
        {props => <RegisterScreen {...props} setUserToken={setUserToken} />}
      </Stack.Screen>
      <Stack.Screen name="Verify">
        {props => <OtpVerifyScreen {...props} setUserToken={setUserToken} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
};

export default AuthStack;
