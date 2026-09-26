import {
  applyMiddleware,
  combineReducers,
  configureStore,
} from '@reduxjs/toolkit';
import logger from 'redux-logger';
import {PersistConfig, persistReducer, persistStore} from 'redux-persist';

import AuthSlice from './Slice/AuthSlice/AuthSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
};
export const reducers = combineReducers({
  auth: AuthSlice,
});

const persistRootReducer = persistReducer(persistConfig, reducers);

export const store = configureStore({
  reducer: persistRootReducer,
  middleware(getDefaultMiddleware) {
    return getDefaultMiddleware({serializableCheck: false}).concat(logger);
  },
});

export const persistor = persistStore(store);
