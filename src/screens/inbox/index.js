//import liraries
import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Alert,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { isEmpty } from 'lodash';
import { Header } from '../../components/Header';
import { CommonActions, useNavigation } from '@react-navigation/native';
import Contacts from 'react-native-contacts';

import { COLORS, METRICS, wp } from '../../constant';
import { microphone } from '../../assets/icons';
import UserCardMsg from '../../components/UserCardMsg';
import FloatingBtn from '../../components/FloatingBtn';
import { inboxData } from '../../helper/dataconstants';
import DropDown from '../../components/DropDown';
import { useDispatch, useSelector } from 'react-redux';
import { getChatUsers } from '../../Redux/Slice/AuthSlice/thunk';
import AsyncStorage from '@react-native-async-storage/async-storage';

// create a component
const Inbox = ({ navigation }) => {
  const dispatch = useDispatch();
  const { navigate } = useNavigation();
  const { userDetails, chatUsers } = useSelector(state => state.auth);

  const [isShowDropDown, setIsShowDropDown] = useState(false);

  const onPressMicroPhone = () => navigate('SelectUser');
  const onPressCard = data => navigate('ChatThread', { data: data });
  const [userContact, setUserContact] = useState([]);
  const onPressMenu = () => setIsShowDropDown(true);

  const onPressItem = data => {
    if (data.title == 'Settings') {
      navigate('Setting');
    } else {
      AsyncStorage.clear();
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [
            {
              name: 'Login',
            },
          ],
        }),
      );
      // dispatch(logout);
    }

    setIsShowDropDown(false);
  };

  const getContacts = () => {
    Contacts.getAll()
      .then(async contacts => {
        // work with contacts
        var contactNumber = contacts.map(item => {
          if (item?.phoneNumbers.length > 0) {
            return item?.phoneNumbers[0].number.replace(/\s/g, '')
          }
          return null
        }).join(",")

        dispatch(
          getChatUsers({
            con_num: contactNumber,
          }),
        )
          .unwrap()
          .then(async res => {
            let finalContacts = [];
            contacts?.map(c => {
              let abc = res?.rows?.filter(
                kItem =>
                  kItem.contactNumber ==
                  c?.phoneNumbers?.[0]?.number?.replace(/[^0-9]/g, ''), // logic changed
              );
              if (isEmpty(abc)) finalContacts.push(c);
            });

            // logic for alphabetic
            let alphabeticContacts = await contactSwapping(finalContacts)

            setUserContact(
              alphabeticContacts?.map(c => {
                return {
                  ...c,
                  userName: c?.displayName || c?.givenName || '',
                };
              }),
            );
          })
          .catch(error => {
            Alert.alert(
              'Blue Pigeon',
              error?.response?.data?.error?.errorMessage,
            );
          });
      })
      .catch(e => {
        //console.log(e);
      });
  };

  const contactSwapping = async (contacts) => {
    await contacts.sort(function (a, b) {
      const name1 = a.displayName || a.givenName
      const name2 = b.displayName || b.givenName

      if (name1 < name2) {
        return -1;
      }
      if (name1 > name2) {
        return 1;
      }
      return 0;
    });
    return contacts
  }

  useEffect(() => {
    getContacts();
  }, []);

  const refreshing = () => {
    //console.log('onRefresh');
  };

  return (
    <View style={styles.container}>
      <Header
        title={"Blue Pigeon "}
        ph={METRICS.DoubleGap}
        isRight
        onPressMenu={onPressMenu}
      />
      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={false}
            onRefresh={() => {
              getContacts();
            }}
          />
        }
        contentContainerStyle={styles.contentContainerStyle}
        showsVerticalScrollIndicator={false}
        bounces={false}>
        <FlatList
          scrollEnabled={false}
          onTouchStart={() => setIsShowDropDown(false)}
          // onRefresh={true}
          // refreshing={refreshing}
          bounces={false}
          data={chatUsers?.rows}
          renderItem={({ item }) => {
            return (
              <UserCardMsg data={item} onPressCard={() => onPressCard(item)} />
            );
          }}
        />
        <FlatList
          scrollEnabled={false}
          onTouchStart={() => setIsShowDropDown(false)}
          bounces={false}
          data={userContact}
          renderItem={({ item }) => {
            return (
              <UserCardMsg
                data={item}
                isInvite
                onPressCard={() => onPressCard(item)}
              />
            );
          }}
        />
      </ScrollView>

      <FloatingBtn icon={microphone} onPress={onPressMicroPhone} />
      <DropDown
        isVisiable={isShowDropDown}
        option={[
          { title: 'Settings', isWarn: false },
          { title: 'Logout', isWarn: false },
        ]}
        onPressItem={onPressItem}
      />
    </View>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  contentContainerStyle: {
    paddingBottom: wp(35)
  }
});

//make this component available to the app
export default Inbox;
