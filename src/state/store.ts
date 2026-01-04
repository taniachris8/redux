import { createStore, combineReducers } from "redux";
import { servicesReducer } from "./reducers/servicesReducer";
import { formReducer } from "./reducers/formReducer";

export const rootReducer = combineReducers({
  servicesReducer,
  formReducer,
 });

const store = createStore(rootReducer);

export default store;
