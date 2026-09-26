//import liraries
import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  Image,
  Text,
  TouchableOpacity,
  Platform,
} from 'react-native';

import {COLORS, FONT, FONTS_SIZE, METRICS, hp, wp} from '../../constant';
import {Header} from '../../components/Header';
import {
  account,
  chats,
  help,
  inviteFriend,
  notification,
  storageData,
  userImg,
} from '../../assets/icons';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';

// create a component
const Setting = () => {
  const {navigate} = useNavigation();
  const {userDetails} = useSelector(state => state.auth);
  const [isLoadImg, setIsLoadImg] = useState(true);

  const onPressProfile = () => navigate('Profile');

  return (
    <View style={styles.container}>
      <Header title="Settings" ph={METRICS.DoubleGap} isBack />
      <View>
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
          onPress={onPressProfile}>
          <Image
            source={
              userDetails?.files?.[0]?.file_path == null
                ? userImg
                : Platform.OS == 'ios'
                ? {uri: userDetails?.files?.[0]?.file_path || ''}
                : isLoadImg
                ? {uri: userDetails?.files?.[0]?.file_path || ''}
                : userImg
            }
            defaultSource={userImg}
            style={styles.userImg}
            resizeMode="contain"
            onError={() => {
              setIsLoadImg(false);
            }}
          />
          <View>
            <Text style={{fontSize: FONTS_SIZE.regular, color: COLORS.black}}>
              {userDetails?.userName || ''}
            </Text>
            <Text
              style={{
                fontSize: FONTS_SIZE.regular,
                color: COLORS.black,
                marginTop: hp(0.5),
              }}>
              {userDetails?.contactNumber || ''}
            </Text>
          </View>
        </TouchableOpacity>
        <View style={styles.divider} />
        <View style={styles.contentContainer}>
          <Image
            source={account}
            style={styles.accountIcon}
            resizeMode="contain"
          />
          <View style={styles.contentDetails}>
            <Text style={styles.titleText}>{'Account'}</Text>
            <Text style={styles.descText}>
              {'Privacy, security, change number'}
            </Text>
          </View>
        </View>
        <View style={styles.contentContainer}>
          <Image
            source={chats}
            style={styles.accountIcon}
            resizeMode="contain"
          />
          <View style={styles.contentDetails}>
            <Text style={styles.titleText}>{'Chats'}</Text>
            <Text style={styles.descText}>
              {'Theme, wallpapers, chat history'}
            </Text>
          </View>
        </View>
        <View style={styles.contentContainer}>
          <Image
            source={notification}
            style={styles.accountIcon}
            resizeMode="contain"
          />
          <View style={styles.contentDetails}>
            <Text style={styles.titleText}>{'Notifications'}</Text>
            <Text style={styles.descText}>{'Message, group & call tones'}</Text>
          </View>
        </View>
        <View style={styles.contentContainer}>
          <Image
            source={storageData}
            style={styles.accountIcon}
            resizeMode="contain"
          />
          <View style={styles.contentDetails}>
            <Text style={styles.titleText}>{'Storage and data'}</Text>
            <Text style={styles.descText}>
              {'Network usage, auto-download'}
            </Text>
          </View>
        </View>
        <View style={styles.contentContainer}>
          <Image
            source={help}
            style={styles.accountIcon}
            resizeMode="contain"
          />
          <View style={styles.contentDetails}>
            <Text style={styles.titleText}>{'Help'}</Text>
            <Text style={styles.descText}>
              {'Help centre, contact us, privacy policy'}
            </Text>
          </View>
        </View>
        <View style={styles.contentContainer}>
          <Image
            source={inviteFriend}
            style={styles.accountIcon}
            resizeMode="contain"
          />
          <View style={styles.contentDetails}>
            <Text style={styles.titleText}>{'Invite a friend'}</Text>
            <Text style={styles.descText}>{''}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  userImg: {
    height: wp(15.6),
    width: wp(15.6),
    margin: wp(5),
    borderRadius: wp(100),
  },
  divider: {
    borderWidth: 0.5,
    borderColor: COLORS.BORDER_GREY,
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: wp(7.46),
    marginTop: hp(2.33),
  },
  accountIcon: {
    width: wp(6.33),
    height: wp(6.33),
  },
  contentDetails: {
    marginLeft: wp(9.33),
  },
  titleText: {
    color: COLORS.black,
    fontSize: FONTS_SIZE.xsmall2,
    fontFamily: FONT.MediumRoboto,
  },
  descText: {
    color: COLORS.DESC_TEXT,
    fontSize: FONTS_SIZE.small,
    fontFamily: FONT.MediumRoboto,
    marginTop: hp(0.5),
  },
});

//make this component available to the app
export default Setting;
