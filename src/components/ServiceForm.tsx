import { nanoid } from "nanoid";
import { useState } from "react";
import { Services } from "./Services";

export type ServiceType = {
  id: string;
  name: string;
  price: number;
};

export function ServiceForm() {
  const [serviceName, setServiceName] = useState("");
  const [servicePrice, setServicePrice] = useState("");
  const [services, setServices] = useState<ServiceType[]>([]);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState("");

  function validateForm(name: string, price: string) {
    if (name.trim().length < 2) {
      setError("Название услуги должно содержать хотя бы 2 символа");
    }
    return name.trim().length >= 2 && Number(price) > 0;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!validateForm(serviceName, servicePrice)) return;

    if (editingId) {
      setServices((prev) =>
        prev.map((service) =>
          service.id === editingId
            ? {
                ...service,
                name: serviceName.trim(),
                price: Number(servicePrice),
              }
            : service
        )
      );
    } else {
      const newService = {
        name: serviceName.trim(),
        id: nanoid(),
        price: Number(servicePrice),
      };
      setServices((prev) => [...prev, newService]);
    }

    setServiceName("");
    setServicePrice("");
    setEditingId("");
  }

  const handleEdit = (id: string) => {
    setEditingId(id);
    const serviceToEdit = services.find((s) => s.id === id);
    if (serviceToEdit) {
      setServiceName(serviceToEdit.name);
      setServicePrice(serviceToEdit.price.toString());
    } else {
      return;
    }
    };
    
    const handleDelete = (id: string) => {
        if (editingId) {
            handleCancel();
        } else {
          setServices((prev) => prev.filter((service) => service.id !== id));
        }
    };

  const handleCancel = () => {
    setServiceName("");
    setServicePrice("");
    setEditingId("");
    };
    

  return (
    <>
      <form className="service-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="service-name-input"
          name="service"
          value={serviceName}
          onChange={(e) => setServiceName(e.target.value)}
          onFocus={() => {
            setError("");
          }}
          placeholder="Например, Замена стекла"
          required
        />
        <input
          type="number"
          min={1}
          className="service-price-input"
          name="price"
          value={servicePrice}
          onChange={(e) => setServicePrice(e.target.value)}
          onFocus={() => {
            setError("");
          }}
          placeholder="Например, 10000"
          required
        />

        <button className="save-btn">Сохранить</button>
        {editingId && (
          <button
            type="button"
            onClick={() => handleCancel()}
            className="cancel-btn">
            Отмена
          </button>
        )}
      </form>
      {error && <p className="error-message">{error}</p>}

          <Services services={services} onEdit={handleEdit} onDelete={handleDelete} editingId={editingId} handleCancel={ handleCancel} />
    </>
  );
}
