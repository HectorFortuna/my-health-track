import axios from 'axios';

const APP_ID = '76d9ad7e';
const APP_KEY = '0838f6c952eabdd4295c9cd22713dd37';

export const nutritionixApi = axios.create({
  baseURL: 'https://trackapi.nutritionix.com/v2',
  headers: {
    'x-app-id': APP_ID,
    'x-app-key': APP_KEY,
    'x-remote-user-id': '0', 
  },
});
