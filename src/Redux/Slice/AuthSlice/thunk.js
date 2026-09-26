import {createAsyncThunk} from '@reduxjs/toolkit';
import axiosClient from '../../../api';
import {ApiConstants} from '../../../api/apiConstants';

export const signup = createAsyncThunk(
  'auth/signup',
  async (params, {rejectWithValue}) => {
    try {
      const response = await axiosClient.post(ApiConstants.signup, params);
      return response?.data?.data;
    } catch (error) {
      // console.log('login error -----------', JSON.stringify(error));
      return rejectWithValue(error);
    }
  },
);

export const verify = createAsyncThunk(
  'auth/verify',
  async (params, {rejectWithValue}) => {
    try {
      const response = await axiosClient.post(ApiConstants.verify, params);
      return response?.data?.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const resend = createAsyncThunk(
  'auth/resend',
  async (params, {rejectWithValue}) => {
    try {
      const response = await axiosClient.post(ApiConstants.resend, params);
      return response?.data?.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const getChatUsers = createAsyncThunk(
  'auth/chatUsers',
  async (params, {rejectWithValue}) => {
    //console.log('params', params);
    let headers = {
      'Content-Type': "application/x-www-form-urlencoded'",
    };
    try {
      const response = await axiosClient.post(
        ApiConstants.chatUsers,
        params,
        headers,
      );
      //console.log('response?.data', response?.data);
      return response?.data?.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const sendCreatechat = createAsyncThunk(
  'auth/sendCreatechat',
  async (params, {rejectWithValue}) => {
    //console.log('params', params);
    let headers = {
      'Content-Type': 'multipart/form-data',
    };
    try {
      const response = await axiosClient.post(
        ApiConstants.sendCreatechat,
        params,
        headers,
      );
      //console.log('response?.data sendCreatechat', response?.data);
      return response?.data?.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const getChatThread = createAsyncThunk(
  'auth/getChatThread',
  async (params, {rejectWithValue}) => {
    //console.log('params', params);

    try {
      const response = await axiosClient.get(
        `${ApiConstants.getChatThread}?userfrom=${params.userfrom}&userto=${params.userto}`,
      );
      //console.log('response?.data getChatThread', response?.data);
      return response?.data?.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const updateUserDetails = createAsyncThunk(
  'auth/updateUserDetails',
  async (params, {rejectWithValue}) => {
    //console.log('params', params);
    let headers = {
      'Content-Type': 'multipart/form-data',
    };
    try {
      const response = await axiosClient.put(
        `${ApiConstants.updateUser}/${params.userId}`,
        params.data,
        headers,
      );
      //console.log('response?.data updateUserDetails', response?.data);
      return response?.data?.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const getuserDetails = createAsyncThunk(
  'auth/getuserDetails',
  async (params, {rejectWithValue}) => {
    //console.log('params', params);

    try {
      const response = await axiosClient.get(
        `${ApiConstants.getUserDetails}/${params.userId}`,
      );
      //console.log('response?.data getuserDetails', response?.data);
      return response?.data?.data?.[0] || {};
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
