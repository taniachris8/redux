import { Service } from "./Service";
import type { ServiceType } from "./ServiceForm";

export type ServicesProps = {
  services: ServiceType[];
  onEdit: (service: ServiceType) => void;
  onDelete: (id: string) => void;
  editingId: string;
  handleCancel: () => void;
};

export function Services({
  services,
  onEdit,
  onDelete,
  editingId,
  handleCancel,
}: ServicesProps) {
  return (
    <>
      <ul className="services-container">
        {services &&
          services.map((service) => (
            <li key={service.id} className="service-item">
              <Service
                service={service}
                onEdit={onEdit}
                onDelete={onDelete}
                editingId={editingId}
                handleCancel={handleCancel}
              />
            </li>
          ))}
      </ul>
    </>
  );
}
