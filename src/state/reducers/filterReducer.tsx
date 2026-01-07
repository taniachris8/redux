import { SET_SEARCH_TERM, CLEAR_SEARCH } from "../actions/actionTypes.ts";

type StateType = {
  searchTerm: string;
};

const initialState: StateType = {
  searchTerm: "",
};

type SetSearchTermAction = {
  type: typeof SET_SEARCH_TERM;
  payload: string;
};

type ClearSearchAction = {
  type: typeof CLEAR_SEARCH;
};

type FilterAction = SetSearchTermAction | ClearSearchAction;

export function filterReducer(
  state = initialState,
  action: FilterAction
): StateType {
  switch (action.type) {
    case SET_SEARCH_TERM:
      return { ...state, searchTerm: action.payload };

    case CLEAR_SEARCH:
      return {
        ...state,
        searchTerm: "",
      };
    default:
      return state;
  }
}
