import {createSlice} from '@reduxjs/toolkit';
import {
  getChatThread,
  getChatUsers,
  getuserDetails,
  resend,
  signup,
  updateUserDetails,
  verify,
} from './thunk';

export const AUTH = 'AUTH';

const AuthSlice = createSlice({
  name: AUTH,
  initialState: {
    isLoading: false,
    error: undefined,
    userDetails: undefined,
    chatUsers: undefined,
    chatThread: undefined,
  },
  reducers: {
    updateDetails: (state, action) => {
      //console.log('action called');
    },
    logout: (state, action) => {
      state.isLoading = false;
      state.error = undefined;
      state.userDetails = undefined;
      state.chatUsers = undefined;
      state.chatThread = undefined;
      //console.log('action called');
    },
  },

  extraReducers: builder => {
    builder.addCase(signup.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(signup.fulfilled, (state, action) => {
      state.isLoading = false;
      state.userDetails = action.payload;
    });
    builder.addCase(signup.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });
    builder.addCase(getuserDetails.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getuserDetails.fulfilled, (state, action) => {
      state.isLoading = false;
      state.userDetails = action.payload;
    });
    builder.addCase(getuserDetails.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });
    builder.addCase(verify.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(verify.fulfilled, (state, action) => {
      state.isLoading = false;
      state.userDetails = action.payload;
    });
    builder.addCase(verify.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });
    builder.addCase(resend.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(resend.fulfilled, (state, action) => {
      state.isLoading = false;
      state.userDetails = action.payload;
    });
    builder.addCase(resend.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });
    builder.addCase(getChatUsers.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getChatUsers.fulfilled, (state, action) => {
      state.isLoading = false;
      state.chatUsers = action.payload;
    });
    builder.addCase(getChatUsers.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });
    builder.addCase(getChatThread.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getChatThread.fulfilled, (state, action) => {
      state.isLoading = false;
      state.chatThread = action.payload;
    });
    builder.addCase(getChatThread.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });
  },
});

export const {updateDetails, logout} = AuthSlice.actions;
export default AuthSlice.reducer;
