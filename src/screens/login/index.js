import React, { useEffect, useState } from 'react';
import { Alert, PermissionsAndroid, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Contacts from 'react-native-contacts';
import { Formik } from 'formik';
import { isEmpty } from 'lodash';
import { Header } from '../../components/Header';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import PhoneInput from 'react-native-international-phone-number';

import { signup } from '../../Redux/Slice/AuthSlice/thunk';
import { COLORS, FONT, FONTS_SIZE, METRICS } from '../../constant';

const Login = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { error } = useSelector(state => state.auth);

  const [value, setValue] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');

 

 

  const handleSubmit = () => {
    if (isEmpty(value)) {
      Alert.alert('Blue Pigeon', 'Please enter the phone number');
    } else {
      dispatch(
        signup({
          contactNumber: `${selectedCountry?.callingCode || ''}${value?.replace(/\s/g, '') || ''
            }`,
        }),
      )
        .unwrap()
        .then(() => {
          navigation.navigate('OTP');
        })
        .catch((error) => {

          Alert.alert(
            'Blue Pigeon',
            JSON.stringify(error),
          );
        });
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Login" ph={METRICS.DoubleGap} />
      <View
        style={{
          paddingHorizontal: METRICS.DoubleGap,
          marginTop: METRICS.TriGap,
        }}>
        <Text style={styles.title}>
          Welcome to <Text style={{ color: COLORS.Primary }}>Blue Pigeon</Text>{' '}
        </Text>
        <Text style={styles.title2}>
          Provide your phone number, so we can be able to send you confirmation
          code.{' '}
        </Text>
        <Formik>
          {() => (
            <>
              <View style={{ marginTop: 20 }}>
                <PhoneInput
                  value={value}
                  maxLength={12}
                  onChangePhoneNumber={text => setValue(text)}
                  selectedCountry={selectedCountry}
                  onChangeSelectedCountry={coutry => setSelectedCountry(coutry)}
                  placeholder="Phone Number"
                  placeholderTextColor={COLORS.black}
                  modalStyles={{
                    countryName: { color: COLORS.black },
                    callingCode: { color: COLORS.black },
                    searchInput: { color: COLORS.black }
                  }}
                  phoneInputStyles={{
                    container: {
                      borderColor: COLORS.GRAY_SHADE,
                      borderWidth: 1,
                    },
                    flagContainer: {
                      borderRightWidth: 0.5,
                      borderColor: COLORS.gray,
                      backgroundColor: 'white',
                      // justifyContent: 'center',
                    },
                  }}
                />
                <View style={{ marginVertical: METRICS.DoubleGap }}>
                  <Text style={styles.terms}>
                    By continuing, you are indicating that you agree to the{' '}
                    <Text style={{ color: COLORS.Primary }}>Privacy Policy</Text>{' '}
                    and <Text style={{ color: COLORS.Primary }}>Terms</Text>.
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
            </>
          )}
        </Formik>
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

export default Login;
