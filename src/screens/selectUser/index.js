//import liraries
import React, {useState} from 'react';
import {View, StyleSheet, FlatList, Alert} from 'react-native';
import {Header} from '../../components/Header';
import {useNavigation} from '@react-navigation/native';
import {isEmpty} from 'lodash';

import {send} from '../../assets/icons';
import {COLORS, METRICS} from '../../constant';
import UserCardMsg from '../../components/UserCardMsg';
import FloatingBtn from '../../components/FloatingBtn';
import {inboxData} from '../../helper/dataconstants';
import {useSelector} from 'react-redux';

// create a component
const SelectUser = () => {
  const {navigate} = useNavigation();
  const {chatUsers} = useSelector(state => state.auth);

  const [inboxDataList, setInboxDataList] = useState(chatUsers?.rows);

  const onPressUser = data => {
    setInboxDataList(
      inboxDataList?.map(item => {
        return {
          ...item,
          isSelected: data?.userId == item?.userId ? !item.isSelected : false,
        };
      }),
    );
  };

  const onPressSend = () => {
    const selectedUser = inboxDataList?.filter(item => item?.isSelected);
    if (isEmpty(selectedUser)) {
      Alert.alert('Blue Pigeon', 'Please select user');
    } else {
      navigate('Recording', {data: selectedUser?.[0]});
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Blue Pigeon" ph={METRICS.DoubleGap} isRight />
      <FlatList
        bounces={false}
        data={inboxDataList}
        renderItem={({item}) => {
          return <UserCardMsg data={item} isSend onPressUser={onPressUser} />;
        }}
      />

      <FloatingBtn icon={send} onPress={onPressSend} />
    </View>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
});

//make this component available to the app
export default SelectUser;
