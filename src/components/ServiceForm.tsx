import { nanoid } from "nanoid";
import { useDispatch, useSelector } from "react-redux";
import { Services } from "./Services";
import { rootReducer } from "../state/store";

import {
  addService,
  updateService,
  deleteService,
  setFormField,
  startEditing,
  cancelEditing,
  setValidationError,
  clearForm,
} from "../state/actions/actionCreator.ts";

export type ServiceType = {
  id: string;
  name: string;
  price: number;
};

export function ServiceForm() {
  const dispatch = useDispatch();

  const { serviceName, servicePrice, editingId, error } = useSelector(
    (state: ReturnType<typeof rootReducer>) => state.formReducer
  );

  const services = useSelector(
    (state: ReturnType<typeof rootReducer>) => state.servicesReducer.services
  );

  function validateForm(name: string, price: number) {
    if (name.trim().length < 2) {
      dispatch(
        setValidationError("Название услуги должно содержать хотя бы 2 символа")
      );
      return false;
    }

    if (!price || price < 0 || !/^\d+$/.test(price.toString())) {
      dispatch(
        setValidationError(
          "Стоимость услуги должна быть числом, которое больше 0"
        )
      );
      return false;
    }
    return true;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const priceNumber = Number(servicePrice);
    if (!validateForm(serviceName, priceNumber)) return;

    if (editingId) {
      dispatch(
        updateService({
          id: editingId,
          name: serviceName.trim(),
          price: priceNumber,
        })
      );
      dispatch(cancelEditing());
    } else {
      dispatch(
        addService({
          id: nanoid(),
          name: serviceName.trim(),
          price: priceNumber,
        })
      );
      dispatch(clearForm());
    }
  }

  return (
    <>
      <form className="service-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="service-name-input"
          name="service"
          value={serviceName}
          onChange={(e) =>
            dispatch(setFormField("serviceName", e.target.value))
          }
          onFocus={() => {
            dispatch(setValidationError(""));
          }}
          placeholder="Например, Замена стекла"
          required
        />
        <input
          type="text"
          className="service-price-input"
          name="price"
          value={servicePrice}
          onChange={(e) =>
            dispatch(setFormField("servicePrice", e.target.value))
          }
          onFocus={() => {
            dispatch(setValidationError(""));
          }}
          placeholder="Например, 10000"
          required
        />

        <button className="save-btn">Сохранить</button>
        {editingId && (
          <button
            type="button"
            onClick={() => dispatch(cancelEditing())}
            className="cancel-btn">
            Отмена
          </button>
        )}
      </form>
      {error && <p className="error-message">{error}</p>}

      <Services
        services={services}
        onEdit={(service) => dispatch(startEditing(service))}
        onDelete={(id) => dispatch(deleteService(id))}
        editingId={editingId}
        handleCancel={() => dispatch(cancelEditing())}
      />
    </>
  );
}
