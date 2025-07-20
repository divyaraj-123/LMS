import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './rootReducer';
import { authApi } from '@/features/api/authApi';
import { courseApi } from "@/features/api/courseApi";
import { purchaseApi } from "@/features/api/purchaseApi";
import { courseProgressApi } from "@/features/api/courseProgressApi";
export const appStore = configureStore({
  reducer: {
    auth: rootReducer,
   [authApi.reducerPath]: authApi.reducer,            // ✅ <-- This was missing // 
    [courseApi.reducerPath]: courseApi.reducer,           // ✅ <-- This was missing
      [ purchaseApi.reducerPath]:  purchaseApi.reducer,   // ✅ <-- This was missing
     [courseProgressApi.reducerPath]: courseProgressApi.reducer,         // ✅ <-- This was missing // 
      
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authApi.middleware, courseApi.middleware,  purchaseApi.middleware , courseProgressApi.middleware)
});

const initializeApp = async () => {
    await appStore.dispatch(authApi.endpoints.loadUser.initiate({},{forceRefetch:true}))
}
initializeApp();