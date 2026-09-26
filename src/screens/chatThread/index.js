//import liraries
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  Alert,
  TouchableOpacity,
} from 'react-native';
import {Header} from '../../components/Header';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused, useNavigation} from '@react-navigation/native';

import DropDown from '../../components/DropDown';
import FloatingBtn from '../../components/FloatingBtn';
import {getChatThread} from '../../Redux/Slice/AuthSlice/thunk';
import {COLORS, FONT, FONTS_SIZE, METRICS, hp, wp} from '../../constant';
import {
  audioWave,
  microphone,
  pauseIcon,
  playIcon,
  seen,
} from '../../assets/icons';
import moment from 'moment';
import Sound from 'react-native-sound';

// create a component
var sound1;
const ChatThread = ({route}) => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const data = route.params?.data;
  const [loaded, setLoaded] = useState(false);
  const {chatThread, userDetails} = useSelector(state => state.auth);
  const [currentSound, setCountSound] = useState({});

  //console.log('currentSound', currentSound);

  const {navigate} = useNavigation();

  const onPressMenu = () => setIsShowDropDown(true);
  const [isShowDropDown, setIsShowDropDown] = useState(false);

  useEffect(() => {
    if (isFocused) {
      dispatch(
        getChatThread({
          userfrom: data.userId || '',
          userto: userDetails?.userId,
        }),
      )
        .unwrap()
        .then(() => {})
        .catch(error => {
          //console.log('error', error);
          Alert.alert(
            'Blue Pigeon',
            error?.response?.data?.error?.errorMessage,
          );
        });
    }
  }, [isFocused]);

  const onPressItem = () => {};

  const onPressMicroPhone = () => navigate('Recording', {data: data});

  const load = url => {
    return new Promise((resolve, reject) => {
      if (!url) {
        return reject('file path is empty');
      }

      sound1 = new Sound(url, '', error => {
        if (error) {
          //console.log('failed to load the file', error);
          return reject(error);
        }
        setLoaded(true);
        return resolve();
      });
    });
  };

  const onPressPlay = async data => {
    setCountSound(data);
    if (!loaded) {
      try {
        await load(data?.chFile?.file_path);
      } catch (error) {
        //console.log(error);
      }
    }
    Sound.setCategory('Playback');
    sound1.play(success => {
      if (success) {
        setLoaded(false);
        //console.log('successfully finished playing');
      } else {
        setLoaded(false);
        //console.log('playback failed due to audio decoding errors');
      }
    });
  };

  const getTimeDuration = url => {
    let sound2 = new Sound(url, '', error => {
      if (error) {
        //console.log('failed to load the file', error);
        return reject(error);
      }
      setLoaded(true);
      return resolve();
    });
    return sound2;
  };

  return (
    <View style={styles.container}>
      <Header
        title="Blue Pigeon"
        ph={METRICS.DoubleGap}
        isBack
        isRight
        hideSearch
        isShowUserDetails
        userData={data}
        onPressMenu={onPressMenu}
      />
      <FlatList
        data={chatThread?.rows}
        bounces={false}
        inverted
        onTouchStart={() => setIsShowDropDown(false)}
        showsVerticalScrollIndicator={false}
        style={{marginBottom: hp(12)}}
        ListFooterComponent={() => <View style={{height: hp(14)}} />}
        renderItem={({item}) => {
          let isCurrentUser = item?.userto == userDetails?.userId;
          return (
            <View style={styles.listContainer}>
              <View
                style={[
                  styles.listContent,
                  {
                    alignSelf: isCurrentUser ? 'flex-end' : 'flex-start',
                    backgroundColor: isCurrentUser
                      ? COLORS.msgPrimary
                      : COLORS.white,
                  },
                ]}>
                <TouchableOpacity
                  onPress={() => {
                    if (loaded && currentSound?.ut_id != item?.ut_id) {
                      sound1.stop();
                      setLoaded(false);
                      onPressPlay(item);
                    } else {
                      if (loaded) {
                        sound1.stop();
                        setLoaded(false);
                      } else {
                        onPressPlay(item);
                      }
                    }
                  }}
                  style={styles.playIconContainer}>
                  <Image
                    source={
                      loaded && currentSound?.ut_id == item?.ut_id
                        ? pauseIcon
                        : playIcon
                    }
                    style={styles.playIcon}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
                <Text style={[styles.recordingTimeText, {marginLeft: wp(2)}]}>
                  {'08:20'}
                </Text>
                <View style={{flex: 1, marginHorizontal: wp(2)}}>
                  <Image
                    source={audioWave}
                    style={{width: '100%', height: hp(5)}}
                    resizeMode="contain"
                  />
                </View>
                <Text style={styles.recordingTimeText}>
                  {/* {getTimeDuration(item?.chFile?.file_path).getDuration()?.toFixed(2) || ''} */}
                  {'08:20'}
                </Text>
              </View>
              <View style={styles.msgTimeContainer}>
                <Image
                  source={seen}
                  style={styles.seenIcon}
                  resizeMode="contain"
                />
                <Text style={styles.msgTime}>
                  {moment(item?.createdAt).format('hh:mm A') || ''}
                </Text>
              </View>
            </View>
          );
        }}
      />

      <FloatingBtn
        icon={microphone}
        containerStyle={styles.bottomMicroPhoneContent}
        onPress={onPressMicroPhone}
      />
      <DropDown
        isVisiable={isShowDropDown}
        option={[
          {title: 'Clear chat', isWarn: false},
          {title: 'Block ', isWarn: true},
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
    backgroundColor: COLORS.BGGREY,
  },
  listContainer: {
    marginTop: wp(4.8),
    marginHorizontal: wp(4.8),
  },
  listContent: {
    backgroundColor: COLORS.msgPrimary,
    borderRadius: wp(4.26),
    padding: wp(4.26),
    width: wp(75),
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    flexDirection: 'row',
    alignItems: 'center',
  },
  playIconContainer: {
    height: wp(11.2),
    width: wp(11.2),
    borderRadius: wp(2.93),
    backgroundColor: COLORS.msgPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playIcon: {
    height: wp(4.53),
    width: wp(4.53),
  },
  recordingTimeText: {
    color: COLORS.black,
    fontFamily: FONT.Regular,
    fontSize: FONTS_SIZE.xsmall,
  },
  msgTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginTop: hp(1),
  },
  seenIcon: {
    height: wp(4.8),
    width: wp(4.8),
    tintColor: COLORS.SEEN_GREY,
  },
  msgTime: {
    marginLeft: wp(3),
    color: COLORS.SEEN_GREY,
    fontSize: FONTS_SIZE.xsmall,
    fontFamily: FONT.Medium,
  },
  bottomMicroPhoneContent: {
    alignSelft: 'center',
    right: null,
  },
});

//make this component available to the app
export default ChatThread;
