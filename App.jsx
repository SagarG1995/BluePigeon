import React, {useEffect, useState} from 'react';
import {Alert, PermissionsAndroid, Platform, StatusBar} from 'react-native';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
//sagar
import Login from './src/screens/login';
import Otp from './src/screens/otp';
import {COLORS} from './src/constant';
import SplashScreen from 'react-native-splash-screen';
import Inbox from './src/screens/inbox';
import SelectUser from './src/screens/selectUser';
import Recording from './src/screens/recording';
import ChatThread from './src/screens/chatThread';
import Setting from './src/screens/setting';
import Profile from './src/screens/profile';
import {persistor, store} from './src/Redux/Store';
import Loading from './src/screens/loading';

const App = () => {
  const Stack = createNativeStackNavigator();
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      SplashScreen.hide();
      getPermission();
    }, 2000);
  }, []);

  const getPermission = () => {
    if (Platform.OS === 'android') {      
      PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.READ_CONTACTS, {
        title: 'Contacts',
        message: 'This app would like to view your contacts.',
        buttonPositive: 'Please accept bare mortal',
      })
        .then(res => {
          console.log('Permission: ', res);
          setLoading(false)
        })
        .catch(error => {
          Alert.alert("Permission error", error)
          console.error('Permission error: ', error);
          setLoading(false)
        });
    }
  };
  if(loading){
    return null
  }
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={null}>
        <StatusBar backgroundColor={COLORS.Primary} />
        <NavigationContainer>
          <Stack.Navigator screenOptions={{headerShown: false}}>
            <Stack.Screen
              name="Loading"
              component={Loading}
              options={{
                animationTypeForReplace: 'push',
                animation: 'slide_from_right',
              }}
            />
            <Stack.Screen
              name="Login"
              component={Login}
              options={{
                animationTypeForReplace: 'push',
                animation: 'slide_from_right',
              }}
            />
            <Stack.Screen
              name="OTP"
              component={Otp}
              options={{
                animationTypeForReplace: 'push',
                animation: 'slide_from_right',
              }}
            />
            <Stack.Screen
              name="Inbox"
              component={Inbox}
              options={{
                animationTypeForReplace: 'push',
                animation: 'slide_from_right',
              }}
            />
            <Stack.Screen
              name="SelectUser"
              component={SelectUser}
              options={{
                animationTypeForReplace: 'push',
                animation: 'slide_from_right',
              }}
            />
            <Stack.Screen
              name="Recording"
              component={Recording}
              options={{
                animationTypeForReplace: 'push',
                animation: 'slide_from_right',
              }}
            />
            <Stack.Screen
              name="ChatThread"
              component={ChatThread}
              options={{
                animationTypeForReplace: 'push',
                animation: 'slide_from_right',
              }}
            />
            <Stack.Screen
              name="Setting"
              component={Setting}
              options={{
                animationTypeForReplace: 'push',
                animation: 'slide_from_right',
              }}
            />
            <Stack.Screen
              name="Profile"
              component={Profile}
              options={{
                animationTypeForReplace: 'push',
                animation: 'slide_from_right',
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </PersistGate>
    </Provider>
  );
};

export default App;
