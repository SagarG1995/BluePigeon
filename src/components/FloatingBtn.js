//import liraries
import React, {Component} from 'react';
import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import {COLORS, hp, wp} from '../constant';
import {microphone} from '../assets/icons';

// create a component
const FloatingBtn = ({icon, onPress, containerStyle}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.container, containerStyle]}>
      <Image source={icon} style={styles.microPhoneIcon} resizeMode="contain" />
    </TouchableOpacity>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    height: wp(18.66),
    width: wp(18.66),
    backgroundColor: COLORS.Primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp(100),
    position: 'absolute',
    bottom: hp(2),
    right: 0,
    margin: wp(4.53),
    alignSelf: 'center',
  },
  microPhoneIcon: {
    height: wp(8),
    width: wp(8),
    tintColor: COLORS.white,
  },
});

//make this component available to the app
export default FloatingBtn;
