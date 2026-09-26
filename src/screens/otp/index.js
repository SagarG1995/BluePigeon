import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { isEmpty } from 'lodash';
import { Header } from '../../components/Header';
import { OtpInput } from 'react-native-otp-entry';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

import { COLORS, FONT, FONTS_SIZE, METRICS } from '../../constant';
import { resend, verify } from '../../Redux/Slice/AuthSlice/thunk';

const OTP = () => {
  const dispatch = useDispatch();
  const { userDetails, error } = useSelector(state => state.auth);

  const [value, setValue] = useState('');
  const navigation = useNavigation();

  const handleSubmit = () => {
    if (isEmpty(value)) {
      Alert.alert('Blue Pigeon', 'Please enter the OTP');
    } else {
      dispatch(
        verify({
          userId: userDetails?.userId || '',
          verificationCode: value || '',
        }),
      )
        .unwrap()
        .then(() => {
          navigation.navigate('Inbox');
        })
        .catch(() => {
          //console.log('error', error);
          Alert.alert(
            'Blue Pigeon',
            error?.response?.data?.error?.errorMessage,
          );
        });
    }
  };

  const onPressResend = () => {
    dispatch(
      resend({
        user_id: userDetails?.userId || '',
      }),
    )
      .unwrap()
      .then(() => {
        Alert.alert('Blue Pigeon', 'OTP send successfully.');
      })
      .catch(() => {
        Alert.alert('Blue Pigeon', error?.response?.data?.error?.errorMessage);
      });
  };

  return (
    <View style={styles.container}>
      {/* <Header ph={METRICS.DoubleGap}/> */}
      <Header isBack title="OTP Verification" ph={METRICS.DoubleGap} />
      <View
        style={{
          paddingHorizontal: METRICS.DoubleGap,
          marginTop: METRICS.TriGap,
        }}>
        <Text style={styles.title}>Verification</Text>
        <Text style={styles.title2}>
          {`We have sent you and SMS with a code to the number that you provided.${userDetails?.verificationCode || ''
            }`}
        </Text>
        <View style={{ marginTop: 20 }}>
          <OtpInput
            numberOfDigits={4}
            focusColor="green"
            focusStickBlinkingDuration={500}
            onTextChange={setValue}
            onFilled={text => {
              //console.log(`OTP is ${text}`)
            }}
            theme={{
              pinCodeContainerStyle: {
                // backgroundColor: 'red',
                width: 64,
                height: 62,
              },
              pinCodeTextStyle: {
                fontFamily: FONT.Bold,
                fontSize: FONTS_SIZE.large,
                color: COLORS.black
              },
              focusedPinCodeContainerStyle: {
                borderColor: COLORS.Primary,
              },
              focusStickStyle: {
                backgroundColor: COLORS.Primary,
              },
            }}
          />
          <View style={{ marginVertical: METRICS.DoubleGap }}>
            <Text style={styles.terms}>
              Didn’t receive the code?{' '}
              <Text onPress={onPressResend} style={{ color: COLORS.Primary }}>
                Resend
              </Text>
            </Text>
          </View>
          <View>
            <TouchableOpacity
              onPress={handleSubmit}
              activeOpacity={0.7}
              style={styles.btn}>
              <Text style={styles.btnText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  btn: {
    backgroundColor: COLORS.Primary,
    borderRadius: 25,
    marginTop: 20,
  },
  btnText: {
    color: COLORS.white,
    fontFamily: FONT.Bold,
    fontSize: FONTS_SIZE.xsmall,
    textAlign: 'center',
    paddingVertical: 14,
  },
  terms: {
    fontSize: FONTS_SIZE.xsmall,
    fontFamily: FONT.Regular,
    color: COLORS.lightgray,
    lineHeight: 20,
  },
  inputStyle: {
    fontFamily: FONT.Bold,
    color: 'red',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D0D5DD',
    padding: 12,
    borderRadius: 8,
  },
  title: {
    fontSize: 24,
    fontFamily: FONT.Medium,
    color: COLORS.black,
  },
  title2: {
    fontSize: FONTS_SIZE.xsmall,
    fontFamily: FONT.Regular,
    color: COLORS.gray,
    marginVertical: 10,
    lineHeight: 20,
  },
});

export default OTP;
