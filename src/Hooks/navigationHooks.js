import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useNavigation, useRoute} from '@react-navigation/native';
import {RootRouteProps, RootStackParamList} from '../Navigation/Routes';

const useAppNavigation = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const navigationParams = route?.params ?? null;

  return {navigation, route, navigationParams};
};

export default useAppNavigation;
