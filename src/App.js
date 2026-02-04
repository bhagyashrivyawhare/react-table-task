import React from "react";
import DataTable from "./components/DataTable";
import DataForm from "./components/DataForm";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <DataForm />
      <hr />
      <DataTable />
    </div>
  );
}

export default App;


