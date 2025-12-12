import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AlbumList from '../screens/AlbumList';
import SubCategoryScreen from '../screens/SubCategoryScreen';
import CategoryScreen from '../screens/CategoryScreen';
import MusicPlayerScreen  from '../screens/MusicPlayerScreen';
import MembershipScreen from '../screens/MembershipScreen';

const Stack = createNativeStackNavigator();

const AppStack = ({ setUserToken }) => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
       <Stack.Screen name="Category">
        {props => <CategoryScreen {...props} setUserToken={setUserToken} />}
      </Stack.Screen>
      <Stack.Screen name="SubCategory">
        {props => <SubCategoryScreen {...props} setUserToken={setUserToken} />}
      </Stack.Screen>
       <Stack.Screen name="AlbumList">
        {props => <AlbumList {...props} setUserToken={setUserToken} />}
      </Stack.Screen>
      <Stack.Screen name="Player">
        {props => <MusicPlayerScreen {...props} setUserToken={setUserToken} />}
      </Stack.Screen>
       <Stack.Screen name="MemberShip">
        {props => <MembershipScreen {...props} setUserToken={setUserToken} />}
      </Stack.Screen>
      
    </Stack.Navigator>
  );
};

export default AppStack;
