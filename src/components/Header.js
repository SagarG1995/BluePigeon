import {useNavigation} from '@react-navigation/native';
import React from 'react';
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {Menu, Provider} from 'react-native-paper';

import {SvgXml} from 'react-native-svg';
import {back, menu, search, tmpUser} from '../assets/icons';
import {COLORS, FONT, FONTS_SIZE, METRICS, hp, wp} from '../constant';

export const Header = ({
  title,
  isBack,
  ph,
  isRight,
  hideSearch,
  isShowUserDetails,
  userData,
  onPressMenu,
}) => {
  const {goBack} = useNavigation();

  return (
    <SafeAreaView style={{backgroundColor: COLORS.Primary}}>
      <View
        style={[
          styles.header,
          {
            paddingHorizontal: ph || 14,
            paddingVertical: isShowUserDetails
              ? METRICS.Gap
              : METRICS.DoubleGap + METRICS.SmallGap,
          },
        ]}>
        {isBack ? (
          <TouchableOpacity onPress={goBack}>
            <SvgXml style={{marginRight: 16}} xml={back} />
          </TouchableOpacity>
        ) : null}
        {isShowUserDetails ? (
          <View style={styles.showUserDetailsContainer}>
            <Image source={tmpUser} style={styles.userImg} resizeMode="cover" />
            <View style={styles.userDetails}>
              <Text style={styles.userNameText}>
                {userData?.userName || ''}
              </Text>
              <Text style={styles.userOnlineText}>{'Online'}</Text>
            </View>
          </View>
        ) : (
          <Text style={styles.font}>{title}</Text>
        )}
        {isRight && (
          <View style={styles.rightIconContainer}>
            {!hideSearch && (
              <TouchableOpacity>
                <Image
                  source={search}
                  style={styles.rightIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            )}
            <TouchableOpacity onPress={onPressMenu} style={{marginLeft: wp(4)}}>
              <Image
                source={menu}
                style={styles.rightIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: COLORS.Primary,
    paddingHorizontal: 14,
    paddingVertical: METRICS.DoubleGap + METRICS.SmallGap,
    flexDirection: 'row',
    alignItems: 'center',
  },
  font: {
    color: COLORS.white,
    fontSize: FONTS_SIZE.large,
    fontFamily: FONT.Bold,
    flex: 1,
  },
  rightIcon: {
    height: wp(4.8),
    width: wp(4.8),
  },
  rightIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  showUserDetailsContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  userImg: {
    borderRadius: wp(100),
    height: wp(14.4),
    width: wp(14.4),
  },
  userDetails: {
    marginLeft: wp(4),
    justifyContent: 'space-between',
  },
  userNameText: {
    color: COLORS.white,
    fontSize: FONTS_SIZE.regular,
    fontFamily: FONT.BoldRoboto,
  },
  userOnlineText: {
    color: COLORS.white,
    fontSize: FONTS_SIZE.xsmall,
    fontFamily: FONT.RegularRoboto,
    marginTop: hp(0.5),
  },
});
