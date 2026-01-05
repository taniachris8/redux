import {
  SET_FORM_FIELD,
  CLEAR_FORM,
  START_EDITING,
  CANCEL_EDITING,
  SET_VALIDATION_ERROR,
} from "../actions/actionTypes.ts";
import type { ServiceType } from "../../components/ServiceForm.tsx";

type StateType = {
  serviceName: string;
  servicePrice: string;
  editingId: string;
  error: string;
};

const initialState: StateType = {
  serviceName: "",
  servicePrice: "",
  editingId: "",
  error: "",
};

type SetFormFieldAction = {
  type: typeof SET_FORM_FIELD;
  payload: {
    field: "serviceName" | "servicePrice";
    value: string;
  };
};

type StartEditingAction = {
  type: typeof START_EDITING;
  payload: ServiceType;
};

type SetValidationErrorAction = {
  type: typeof SET_VALIDATION_ERROR;
  payload: string;
};

type CancelEditingAction = {
  type: typeof CANCEL_EDITING;
};

type ClearFormAction = {
  type: typeof CLEAR_FORM;
};

type FormAction =
  | SetFormFieldAction
  | StartEditingAction
  | SetValidationErrorAction
  | CancelEditingAction
  | ClearFormAction;


export function formReducer(
  state = initialState,
  action: FormAction
): StateType {
  switch (action.type) {
    case SET_FORM_FIELD:
      return { ...state, [action.payload.field]: action.payload.value };
    case START_EDITING: {
      console.log(action.payload)
      return {
        ...state,
        editingId: action.payload.id,
        serviceName: action.payload.name,
        servicePrice: action.payload.price.toString(),
        error: "",
      };
    }

    case CANCEL_EDITING:
      return {
        ...state,
        editingId: "",
        serviceName: "",
        servicePrice: "",
        error: "",
      };
    case CLEAR_FORM:
      return { ...state, serviceName: "", servicePrice: "", error: "" };
    case SET_VALIDATION_ERROR:
      return { ...state, error: action.payload };
    default:
      return state;
  }
}
