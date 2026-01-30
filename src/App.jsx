import React from "react";
import "./App.css";
import PrincipalEditionVehicle from "./features/PrincipalEditionVehicle";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-100 p-4">
        <PrincipalEditionVehicle />
      </div>
    </QueryClientProvider>
  );
}

export default App;
