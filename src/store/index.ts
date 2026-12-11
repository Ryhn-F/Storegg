import AsyncStorage from "@react-native-async-storage/async-storage";
import { configureStore } from "@reduxjs/toolkit";
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from "redux-persist";

import settings from "./settings-slice";
import wallet from "./wallet-slice";

export const store = configureStore({
  reducer: {
    wallet: persistReducer({ key: "wallet", storage: AsyncStorage }, wallet),
    settings: persistReducer(
      { key: "settings", storage: AsyncStorage },
      settings,
    ),
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // redux-persist's own actions carry functions; that's expected.
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
