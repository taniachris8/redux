type DeleteConfirmationModalProps = {
  setDeleteModal: (value: boolean) => void;
  onDelete: (id: string) => void;
  id: string;
  handleCancel: () => void;
};

export function DeleteConfirmationModal({
  setDeleteModal,
  onDelete,
  id,
  handleCancel,
}: DeleteConfirmationModalProps) {
  return (
    <>
      <div className="modal-overlay" onClick={() => setDeleteModal(false)} />
      <div className="modal">
        <p className="modal-text">
          Вы действительно хотите удалить эту услугу? Нажмите кнопку "Удалить"
          для подтверждения.
        </p>
        <div className="modal-buttons">
          <button className="back-btn" onClick={() => setDeleteModal(false)}>
            Назад
          </button>
          <button
            onClick={() => {
              onDelete(id);
              setDeleteModal(false);
              handleCancel();
            }}
            className="delete-modal-btn">
            Удалить
          </button>
        </div>
      </div>
    </>
  );
}
