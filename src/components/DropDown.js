//import liraries
import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, FlatList} from 'react-native';
import {COLORS, FONT, FONTS_SIZE, hp, wp} from '../constant';

// create a component
const DropDown = ({isVisiable, option, onPressItem}) => {
  if (!isVisiable) return null;
  return (
    <View style={styles.container}>
      <FlatList
        data={option}
        ItemSeparatorComponent={() => <View style={{height: hp(2)}} />}
        renderItem={({item}) => {
          return (
            <TouchableOpacity onPress={() => onPressItem(item)}>
              <Text
                style={[
                  styles.titleText,
                  {color: item.isWarn ? COLORS.RED : COLORS.black},
                ]}>
                {item.title || ''}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    position: 'absolute',
    right: wp(4),
    top: hp(8),
    width: wp(40),
    padding: wp(4.13),
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 10,
  },
  titleText: {
    color: COLORS.black,
    fontSize: FONTS_SIZE.xsmall2,
    fontFamily: FONT.Regular,
  },
});

//make this component available to the app
export default DropDown;
