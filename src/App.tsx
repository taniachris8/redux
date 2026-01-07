import "./App.css";
import { SearchFilter } from "./components/serviceFilter/SearchFilter";
import { ServiceForm } from "./components/serviceForm/ServiceForm";
import { ServiceList } from "./components/ServiceList";
import { useSelector } from "react-redux";
import { rootReducer } from "./state/store";
import { ServicesStats } from "./components/ServicesStats";

import {
  selectServices,
  selectFilteredServices,
  selectFilterStats,
} from "./state/selectors/serviceSelectors";

export type ServiceType = {
  id: string;
  name: string;
  price: number;
};

function App() {
  const { serviceName, servicePrice, editingId, error } = useSelector(
    (state: ReturnType<typeof rootReducer>) => state.formReducer
  );
  const services = useSelector(selectServices);

  const filteredServices = useSelector(selectFilteredServices);
  const filterStats = useSelector(selectFilterStats);
  const searchTerm = useSelector(
    (state: ReturnType<typeof rootReducer>) => state.filterReducer.searchTerm
  );

  return (
    <>
      <div className="container">
        <ServiceForm
          serviceName={serviceName}
          servicePrice={servicePrice}
          editingId={editingId}
          error={error}
        />
        <SearchFilter searchTerm={searchTerm} />
        <ServicesStats
          searchTerm={searchTerm}
          found={filterStats.found}
          total={filterStats.total}
        />
        {!searchTerm ? (
          <ServiceList services={services} editingId={editingId} />
        ) : (
          <ServiceList services={filteredServices} editingId={editingId} />
        )}
      </div>
    </>
  );
}

export default App;
