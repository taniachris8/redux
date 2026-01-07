import { createStore, combineReducers } from "redux";
import { servicesReducer } from "./reducers/servicesReducer";
import { formReducer } from "./reducers/formReducer";
import { filterReducer } from "./reducers/filterReducer";

export const rootReducer = combineReducers({
  servicesReducer,
  formReducer,
  filterReducer
 });

const store = createStore(rootReducer);

export default store;
