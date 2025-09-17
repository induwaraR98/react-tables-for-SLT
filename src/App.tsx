import { Routes, Route } from "react-router-dom";
import DistributionTable from "./DistributionTable";
import SalesTable from "./SalesTable";

const distributionData = [
  { category: "Food", incidentCount: 50, percentage: 60 },
  { category: "Electronics", incidentCount: 20, percentage: 40 },
];

function App() {
  return (
    <Routes>
      <Route path="/" element={<DistributionTable data={distributionData} />} />
      <Route path="/sales/:categoryName" element={<SalesTable />} />
    </Routes>
  );
}

export default App;
