//import liraries
import React, {Component} from 'react';
import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import {COLORS, FONT, FONTS_SIZE, hp, wp} from '../constant';
import {check, microphone, seen, tmpUser, userImg} from '../assets/icons';

// create a component
const UserCardMsg = ({data, isSend, isInvite, onPressCard, onPressUser}) => {
  return (
    <TouchableOpacity
      disabled={isInvite}
      onPress={onPressCard}
      style={styles.mainContainer}>
      <Image
        source={userImg}
        style={styles.tmpUserIcon}
        defaultSource={userImg}
        resizeMode="contain"
      />
      <View style={{flex: 1, marginLeft: wp(4.33)}}>
        <Text style={styles.userNameText}>{data?.userName || ''}</Text>
        <View style={styles.userMsgDesc}>
          {/* <Image
            source={microphone}
            style={[
              styles.microPhone,
              {tintColor: data?.isUnread ? COLORS.Primary : COLORS.GRAY_SHADE2},
            ]}
            resizeMode="contain"
          /> */}
          <Text
            style={[
              styles.userMsgText,
              {color: data?.isUnread ? COLORS.Primary : COLORS.GRAY_SHADE2},
            ]}>{``}</Text>
          {isSend ? (
            <TouchableOpacity
              onPress={() => onPressUser(data)}
              style={{
                height: wp(6.4),
                width: wp(6.4),
                borderWidth: data?.isSelected ? 0 : 1,
                borderRadius: wp(1.33),
                backgroundColor: data?.isSelected
                  ? COLORS.Primary
                  : COLORS.white,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              {data?.isSelected && (
                <Image
                  source={check}
                  style={{width: wp(3.2), height: wp(3.2)}}
                  resizeMode="contain"
                />
              )}
            </TouchableOpacity>
          ) : (
            <>
              {data?.seen && (
                <View>
                  <Image
                    source={seen}
                    style={styles.seenIcon}
                    resizeMode="contain"
                  />
                </View>
              )}
              {data?.isUnread && (
                <View
                  style={{
                    backgroundColor: COLORS.Primary,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: wp(100),
                    height: wp(5.86),
                    width: wp(5.86),
                  }}>
                  <Text
                    style={{
                      fontSize: FONTS_SIZE.xsmall2,
                      color: COLORS.white,
                      fontFamily: FONT.RegularRoboto,
                    }}>
                    {'4'}
                  </Text>
                </View>
              )}
              {isInvite && (
                <View
                  style={{
                    backgroundColor: COLORS.Primary,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: wp(100),
                    height: wp(5.86),
                    width: wp(16),
                  }}>
                  <Text
                    style={{
                      fontSize: FONTS_SIZE.xsmall2,
                      color: COLORS.white,
                      fontFamily: FONT.RegularRoboto,
                    }}>
                    {'Invite'}
                  </Text>
                </View>
              )}
            </>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

// define your styles
const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    flexDirection: 'row',
    marginHorizontal: wp(4.26),
    marginTop: hp(3),
  },
  tmpUserIcon: {
    height: wp(14.13),
    width: wp(14.13),
    borderRadius: wp(100),
  },
  userNameText: {
    fontSize: FONTS_SIZE.regular,
    fontFamily: FONT.MediumRoboto,
    color: COLORS.black,
  },
  userMsgDesc: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp(0.5),
  },
  microPhone: {
    height: wp(4.8),
    width: wp(4.8),
    tintColor: COLORS.GRAY_SHADE2,
  },
  userMsgText: {
    fontSize: FONTS_SIZE.xsmall2,
    fontFamily: FONT.RegularRoboto,
    color: COLORS.GRAY_SHADE2,
    flex: 1,
    marginLeft: wp(1),
  },
  seenIcon: {
    height: wp(4.45),
    width: wp(4.45),
  },
});

//make this component available to the app
export default UserCardMsg;
