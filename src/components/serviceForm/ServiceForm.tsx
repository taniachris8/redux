import { nanoid } from "nanoid";
import { useDispatch } from "react-redux";
import {
  addService,
  updateService,
  setFormField,
  cancelEditing,
  setValidationError,
  clearForm,
} from "../../state/actions/actionCreator.ts";

type ServiceFormProps = {
  serviceName: string;
  servicePrice: string;
  editingId: string;
  error: string;
};

export function ServiceForm({
  serviceName,
  servicePrice,
  editingId,
  error,
}: ServiceFormProps) {
  const dispatch = useDispatch();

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
    </>
  );
}
