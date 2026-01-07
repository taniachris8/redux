import { useDispatch } from "react-redux";
import { Service } from "./Service.tsx";
import type { ServiceType } from "../App.tsx";
import {
  deleteService,
  startEditing,
  cancelEditing,
} from "../state/actions/actionCreator.ts";

export type ServicesProps = {
  services: ServiceType[];
  editingId: string;
};

export function ServiceList({ services, editingId }: ServicesProps) {
  const dispatch = useDispatch();
  return (
    <>
      <ul className="services-container">
        {services &&
          services.map((service) => (
            <li key={service.id} className="service-item">
              <Service
                service={service}
                onEdit={(service) => dispatch(startEditing(service))}
                onDelete={(id) => dispatch(deleteService(id))}
                editingId={editingId}
                handleCancel={() => dispatch(cancelEditing())}
              />
            </li>
          ))}
      </ul>
    </>
  );
}
