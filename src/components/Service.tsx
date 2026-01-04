import { DeleteConfirmationModal } from "./DeleteConfirmationModal";
import type { ServiceType } from "./ServiceForm";
import { useState } from "react";

type ServiceProps = {
  service: ServiceType;
  onEdit: (service: ServiceType) => void;
  onDelete: (id: string) => void;
  editingId: string;
  handleCancel: () => void;
};

export function Service({
  service,
  onEdit,
  onDelete,
  editingId,
  handleCancel,
}: ServiceProps) {
  const { id, name, price } = service;
  const [deleteModal, setDeleteModal] = useState(false);

  const handleClick = () => {
    if (editingId) {
      handleCancel();
      return;
    }
    setDeleteModal(true);
  };

  return (
    <>
      <div className={editingId === id ? "service editing" : "service"}>
        <p className="service-name">{name}</p>
        <p className="service-price">{price}</p>
        <img
          src="/icons/icons8-edit-50.png"
          alt="Edit icon"
          className="edit-btn"
          onClick={() => onEdit(service)}
        />
        <img
          src="/icons/icons8-delete-50.png"
          alt="Delete icon"
          className="delete-btn"
          onClick={() => handleClick()}
        />
      </div>
      {deleteModal && (
        <DeleteConfirmationModal
          setDeleteModal={setDeleteModal}
          onDelete={onDelete}
          id={id}
        />
      )}
    </>
  );
}
