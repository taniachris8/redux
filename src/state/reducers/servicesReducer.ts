import {
  ADD_SERVICE,
  DELETE_SERVICE,
  UPDATE_SERVICE,
} from "../actions/actionTypes.ts";
import type { ServiceType } from "../../components/ServiceForm.tsx";

type StateType = {
  services: ServiceType[];
};

const initialState: StateType = {
  services: [],
};

type ActionType = {
  type: string;
  payload: any;
};

export function servicesReducer(
  state = initialState,
  action: ActionType
): StateType {
  switch (action.type) {
    case ADD_SERVICE:
      return { ...state, services: [...state.services, action.payload] };
    case UPDATE_SERVICE:
      return {
        ...state,
        services: state.services.map((s) =>
          s.id === action.payload.id ? action.payload : s
        ),
      };
    case DELETE_SERVICE:
      console.log("clicked deleted");
      return {
        ...state,
        services: state.services.filter((s) => s.id !== action.payload),
      };
    default:
      return state;
  }
}
