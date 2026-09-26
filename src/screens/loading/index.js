//import liraries
import React, {Component, useEffect} from 'react';
import {View, Text, StyleSheet, ActivityIndicator} from 'react-native';
import {useSelector} from 'react-redux';
import {isEmpty} from 'lodash';

import {COLORS} from '../../constant';
import {CommonActions} from '@react-navigation/native';

// create a component
const Loading = ({navigation}) => {
  const {userDetails} = useSelector(state => state.auth);
  //console.log('userDetails', userDetails);

  useEffect(() => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [
          {
            name: isEmpty(userDetails?.token) ? 'Login' : 'Inbox',
            // name: isEmpty(userDetails?.token) ? 'Login' : 'Login',
          },
        ],
      }),
    );
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size={'large'} color={COLORS.Primary} />
    </View>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
});

//make this component available to the app
export default Loading;
