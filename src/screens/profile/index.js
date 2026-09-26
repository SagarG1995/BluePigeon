//import liraries
import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  Alert,
  Dimensions,
} from 'react-native';
import {isEmpty} from 'lodash';
import moment from 'moment';
import {Header} from '../../components/Header';
import Modal from 'react-native-modal';
import ActionSheet from 'react-native-actionsheet';
import {useDispatch, useSelector} from 'react-redux';
import ImageResizer from 'react-native-image-resizer';
import ImagePicker from 'react-native-image-crop-picker';

import {COLORS, FONT, FONTS_SIZE, METRICS, hp, wp} from '../../constant';
import {call, camera, edit, user, userImg} from '../../assets/icons';
import {
  getuserDetails,
  updateUserDetails,
} from '../../Redux/Slice/AuthSlice/thunk';

// create a component
const Profile = () => {
  const optionPickerRef = useRef(null);
  const dispatch = useDispatch();
  const [isEditable, setIsEditable] = useState(false);

  const {userDetails} = useSelector(state => state.auth);
  const onPressEdit = () => setIsEditable(true);
  const onBackdropPress = () => setIsEditable(false);
  const [userName, setUserName] = useState('');
  const [profilePhoto, setProfilePhoto] = useState({});

  useEffect(() => {
    if (userDetails) {
      setUserName(userDetails?.userName || '');
    }
  }, []);

  //console.log('profilePhoto', profilePhoto);
  const onPressSave = () => {
    if (userName == '') {
      Alert.alert('Please enter the user name');
    } else {
      setIsEditable(false);
      const formData = new FormData();
      formData.append('first_name', userName || '');
      formData.append('userName', userName || '');
      if (isEmpty(profilePhoto)) {
        formData.append('photo', {});
      } else {
        let filePath = profilePhoto?.path;
        const getFileSplit = filePath?.split('.');
        var getFileExe = getFileSplit?.[getFileSplit?.length - 1] || '';
        formData.append('photo', {
          uri: `file://${filePath}` || '',
          name:
            moment()
              .unix()
              .toString()
              .concat(`.${getFileExe || ''}`) || '',
          type: 'image/jpeg' || '',
        });
      }
      dispatch(
        updateUserDetails({
          userId: userDetails?.userId || '',
          data: formData,
        }),
      )
        .unwrap()
        .then(() => {
          dispatch(
            getuserDetails({
              userId: userDetails?.userId || '',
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
        })
        .catch(error => {
          //console.log('error', error);
          Alert.alert(
            'Blue Pigeon',
            error?.response?.data?.error?.errorMessage,
          );
        });
    }
  };

  const openCameraPicker = () => {
    ImagePicker.openCamera({
      width: 300,
      height: 400,
      cropping: true,
    }).then(image => {
      //console.log(image);
      selectedImage(image);
    });
  };

  const openGalleryPicker = () => {
    ImagePicker.openPicker({
      multiple: false,
    }).then(image => {
      //console.log(image);
      selectedImage(image);
    });
  };

  const selectedImage = imageData => {
    //console.log('imageData imageData', imageData);
    ImageResizer.createResizedImage(
      imageData?.sourceURL || imageData?.path,
      Dimensions.get('screen').width,
      Dimensions.get('screen').height,
      'PNG',
      20,
      0,
    )
      .then(response => {
        setProfilePhoto(response);
        setTimeout(() => {
          onPressSave();
        }, 500);
      })
      .catch(err => {
        // Oops, something went wrong. Check that the filename is correct and
        // inspect err to get more details.
      });
  };

  return (
    <View style={styles.container}>
      <Header title="Profile" ph={METRICS.DoubleGap} isBack />
      <View style={styles.userImgContainer}>
        <Image
          source={
            userDetails?.files?.[0]?.file_path == null
              ? userImg
              : {uri: userDetails?.files?.[0]?.file_path || ''}
          }
          style={styles.userIcon}
          resizeMode="contain"
        />
        <TouchableOpacity
          onPress={() => optionPickerRef.current?.show()}
          style={styles.cameraContainer}>
          <Image
            source={camera}
            style={styles.cameraIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
      <View style={styles.contentContainer}>
        <Image source={user} style={styles.accountIcon} resizeMode="contain" />
        <View style={styles.contentDetails}>
          <Text style={styles.descText}>{'Name'}</Text>
          <Text style={styles.titleText}>{userDetails?.userName || ''}</Text>
        </View>
        <TouchableOpacity onPress={onPressEdit}>
          <Image source={edit} style={styles.editIcon} resizeMode="contain" />
        </TouchableOpacity>
      </View>
      <View style={styles.contentContainer}>
        <Image source={call} style={styles.accountIcon} resizeMode="contain" />
        <View style={styles.contentDetails}>
          <Text style={styles.descText}>{'Phone'}</Text>
          <Text style={styles.titleText}>
            {userDetails?.contactNumber || ''}
          </Text>
        </View>
      </View>
      <Modal
        isVisible={isEditable}
        avoidKeyboard
        onBackdropPress={onBackdropPress}
        style={{justifyContent: 'flex-end', margin: 0}}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitleText}>{'Enter your name'}</Text>
          <TextInput
            style={styles.modalInput}
            value={userName}
            onChangeText={setUserName}
          />
          <View style={styles.modalOption}>
            <TouchableOpacity onPress={onBackdropPress}>
              <Text
                style={[styles.modalOptionText, {color: COLORS.GRAY_SHADE2}]}>
                {'Cancel'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onPressSave}>
              <Text
                style={[
                  styles.modalOptionText,
                  {
                    marginLeft: wp(6),
                  },
                ]}>
                {'Save'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <ActionSheet
        ref={optionPickerRef}
        title={'Select option to upload your best photo '}
        options={['Camera', 'Gallery', 'cancel']}
        cancelButtonIndex={2}
        onPress={index => {
          if (index == 0) {
            openCameraPicker();
            //console.log('Camera Option selected');
          } else if (index == 1) {
            openGalleryPicker();
            //console.log('Gallery Option selected');
          } else {
            //console.log('Else Called');
          }
        }}
      />
    </View>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  userImgContainer: {
    alignItems: 'center',
    marginTop: hp(3.94),
    height: wp(35.2),
    width: wp(35.2),
    alignSelf: 'center',
  },
  userIcon: {
    height: wp(35.2),
    width: wp(35.2),
    borderRadius: wp(100),
  },
  cameraContainer: {
    height: wp(8.53),
    width: wp(8.53),
    borderRadius: wp(100),
    backgroundColor: COLORS.Primary,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: hp(1),
    right: wp(2),
  },
  cameraIcon: {
    height: wp(3.2),
    width: wp(3.2),
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: wp(7.46),
    marginTop: hp(2.33),
  },
  accountIcon: {
    width: wp(5.33),
    height: wp(5.33),
  },
  contentDetails: {
    marginLeft: wp(9.33),
    flex: 1,
  },
  titleText: {
    color: COLORS.black,
    fontSize: FONTS_SIZE.xsmall2,
    fontFamily: FONT.RegularRoboto,
  },
  descText: {
    color: COLORS.DESC_TEXT,
    fontSize: FONTS_SIZE.small,
    fontFamily: FONT.RegularRoboto,
    marginTop: hp(0.5),
  },
  editIcon: {
    height: wp(4.26),
    width: wp(4.26),
  },
  modalContent: {
    backgroundColor: COLORS.white,
    paddingBottom: hp(4),
    padding: wp(4),
  },
  modalTitleText: {
    color: COLORS.black,
    fontSize: FONTS_SIZE.large,
    fontFamily: FONT.BoldRoboto,
  },
  modalInput: {
    borderBottomWidth: 2,
    borderColor: COLORS.Primary,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginVertical: hp(1),
    fontSize: FONTS_SIZE.regular,
    paddingVertical: hp(1),
  },
  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  modalOptionText: {
    color: COLORS.Primary,
    fontSize: FONTS_SIZE.xsmall2,
    fontFamily: FONT.Medium,
  },
});

//make this component available to the app
export default Profile;
