import axios from 'axios';
import {store} from '../Redux/Store';

const axiosClient = axios.create();

// axiosClient.interceptors.request.use(req => {
//   const authToken = store.getState().auth.userDetails.token;

//   //console.log('authToken', authToken);

//   // if (authToken) {
//   //   req.headers.Authorization = 'Bearer ' + authToken;
//   // }

//   return req;
// });

export default axiosClient;
