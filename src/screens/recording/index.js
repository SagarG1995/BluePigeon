//import liraries
import React, {useEffect, useState} from 'react';
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  PermissionsAndroid,
  Text,
  Platform,
  Alert,
} from 'react-native';
import moment from 'moment';
import {Header} from '../../components/Header';
import AudioRecord from 'react-native-audio-record';
import Sound from 'react-native-sound';
import * as Progress from 'react-native-progress';

import {COLORS, FONT, FONTS_SIZE, METRICS, hp, wp} from '../../constant';
import {useNavigation} from '@react-navigation/native';
import {deleteIcon, pause, play, runMicroPhone, send} from '../../assets/icons';
import {useDispatch, useSelector} from 'react-redux';
import {sendCreatechat} from '../../Redux/Slice/AuthSlice/thunk';

// create a component
const options = {
  sampleRate: 16000,
  channels: 1,
  bitsPerSample: 16,
  wavFile: 'test.wav',
};

let sound = null;
const Recording = ({route}) => {
  const data = route.params?.data;
  const {userDetails} = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const {navigate, goBack} = useNavigation();

  const [audioFile, setAudioFile] = useState();
  const [loaded, setLoaded] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const [progessBar, setProcessBar] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);

  const askPermission = async () => {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      {
        title: 'App Record Permission',
        message: 'Chat App needs access to your microphone',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      AudioRecord.init(options);
      //console.log('You can use the Record');
    } else {
      //console.log('Record permission denied');
    }
  };

  useEffect(() => {
    askPermission();
  }, []);

  useEffect(() => {
    if (isRecording) {
      const intervalId = setInterval(() => {
        setProcessBar(progessBar == 20 ? 1 : progessBar + 1);
        setTimeLeft(timeLeft + 1);
      }, 1000);
      return () => clearInterval(intervalId);
    }
  }, [timeLeft, isRecording]);

  //console.log('timeLeft', timeLeft);
  //console.log('progessBar', progessBar);

  const load = () => {
    return new Promise((resolve, reject) => {
      if (!audioFile) {
        return reject('file path is empty');
      }

      sound = new Sound(audioFile, '', error => {
        if (error) {
          //console.log('failed to load the file', error);
          return reject(error);
        }
        setLoaded(true);
        return resolve();
      });
    });
  };

  const playSound = async () => {
    //console.log('data', data, audioFile);

    const formData = new FormData();
    formData.append('sendfrom', data?.userId || '');
    formData.append('sendto', userDetails?.userId || '');
    formData.append('photo', {
      uri: `file://${audioFile}` || '',
      name:
        moment()
          .unix()
          .toString()
          .concat(`.${'wav' || ''}`) || '',
      type: 'audio/wav' || '',
    });
    dispatch(sendCreatechat(formData))
      .unwrap()
      .then(() => {
        navigate('ChatThread', {data: data});
      })
      .catch(error => {
        //console.log('error', error);
        // Alert.alert('Blue Pigeon', error?.response?.data?.error?.errorMessage);
      });
    // if (!loaded) {
    //   try {
    //     await load();
    //   } catch (error) {
    //     //console.log(error);
    //   }
    // }

    // Sound.setCategory('Playback');

    // sound.play(success => {
    //   if (success) {
    //     //console.log('successfully finished playing');
    //   } else {
    //     //console.log('playback failed due to audio decoding errors');
    //   }
    //   // this.sound.release();
    // });
  };

  const onPressRecordSound = async () => {
    setIsRecording(!isRecording);
    if (isRecording) {
      //console.log('stop record');
      let audioFile = await AudioRecord.stop();
      //console.log('audioFile', audioFile);
      setAudioFile(audioFile);
    } else {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          {
            title: 'App Record Permission',
            message: 'Chat App needs access to your microphone',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          //console.log('You can use the Record');
          setTimeLeft(0);
          setProcessBar(0);
          setLoaded(false);
          AudioRecord.start();
        } else {
          //console.log('Record permission denied');
        }
      } catch (err) {
        console.warn(err);
      }
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Recording" isBack ph={METRICS.DoubleGap} />

      <View style={styles.microPhoneContainer}>
        <View>
          <Progress.Circle
            size={wp(44)}
            progress={progessBar / 20}
            style={{
              position: 'absolute',
              bottom: -hp(Platform.OS == 'ios' ? 2.5 : 4),
              alignSelf: 'center',
            }}></Progress.Circle>
          <Image
            source={runMicroPhone}
            style={styles.microPhoneIcon}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.seocndText}>{timeLeft}</Text>
      </View>
      <View style={styles.footerContainer}>
        {!isRecording && (
          <TouchableOpacity
            onPress={() => {
              setAudioFile('');
              setTimeLeft(0);
              setProcessBar(0);
            }}
            style={styles.footerContent}>
            <Image
              source={deleteIcon}
              style={styles.footerIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
        <TouchableOpacity
          onPress={onPressRecordSound}
          style={styles.footerCenter}>
          <Image
            source={isRecording ? pause : play}
            style={styles.footerCenterIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        {!isRecording && (
          <TouchableOpacity onPress={playSound} style={styles.footerContent}>
            <Image
              source={send}
              style={styles.footerIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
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
  microPhoneContainer: {
    // alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  microPhoneIcon: {
    height: hp(15.27),
    width: wp(18),
    alignSelf: 'center',
  },
  footerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hp(4),
    flexDirection: 'row',
  },
  footerContent: {
    height: wp(13.86),
    width: wp(13.86),
    borderRadius: wp(100),
    backgroundColor: COLORS.GREY_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerIcon: {
    height: wp(6.4),
    width: wp(6.4),
    tintColor: COLORS.black,
  },
  footerCenter: {
    marginHorizontal: wp(4.4),
    // borderWidth: 1,
  },
  footerCenterIcon: {
    height: wp(24.67),
    width: wp(24.67),
  },
  seocndText: {
    fontFamily: FONT.MediumRoboto,
    fontSize: FONTS_SIZE.largeUlta,
    color: COLORS.black,
    marginTop: hp(4),
    textAlign: 'center',
  },
});

//make this component available to the app
export default Recording;
