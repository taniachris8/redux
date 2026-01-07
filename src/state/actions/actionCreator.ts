import type { ServiceType } from "../../App.tsx";
import {
  ADD_SERVICE,
  DELETE_SERVICE,
  UPDATE_SERVICE,
  SET_FORM_FIELD,
  CLEAR_FORM,
  START_EDITING,
  CANCEL_EDITING,
  SET_VALIDATION_ERROR,
  SET_SEARCH_TERM,
  CLEAR_SEARCH,
} from "./actionTypes.ts";

export const addService = (service: ServiceType) => ({
  type: ADD_SERVICE,
  payload: service,
});

export const deleteService = (id: string) => ({
  type: DELETE_SERVICE,
  payload: id,
});

export const updateService = (service: ServiceType) => ({
  type: UPDATE_SERVICE,
  payload: service,
});

export const setFormField = (
  field: "serviceName" | "servicePrice",
  value: string
) => ({
  type: SET_FORM_FIELD,
  payload: { field, value },
});

export const startEditing = (service: ServiceType) => ({
  type: START_EDITING,
  payload: service,
});

export const cancelEditing = () => ({
  type: CANCEL_EDITING,
});

export const clearForm = () => ({
  type: CLEAR_FORM,
});

export const setValidationError = (error: string) => ({
  type: SET_VALIDATION_ERROR,
  payload: error,
});

export const setSearchTerm = (searchTerm: string) => ({
  type: SET_SEARCH_TERM,
  payload: searchTerm,
});

export const clearSearch = () => ({
  type: CLEAR_SEARCH,
})