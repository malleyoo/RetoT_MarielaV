import React, { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import CardEditionVehicle from "./CardEditionVehicle";
import { vehicleService } from "../core/modules/ServiceVehicle";
import CardVehicle from "./CardVehicle";
import { Input, Button, Card, Pagination } from "../shared/components/ui";
import PreviewCardEdition from "./PreviewCardEdition";
import NewVehicleRegistration from "./NewVehicleRegistration";

function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}

const PrincipalEditionVehicle = () => {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm);

  const [error, setError] = useState(false);
  const [mode, setMode] = useState("preview");

  const [vehicleData, setVehicleData] = useState({
    id: null,
    name: "",
    plate: "",
    brand: "",
    year: "",
    status: "bueno",
    statusLabel: "",
    description: "",
    lastServiceDate: "",
    mileage: "",
    gpsStatus: "",
    location: "",
    updatedAt: "",
  });

  const { data: vehicles = [], isLoading } = useQuery({
    queryKey: ["vehicles", debouncedSearch],
    queryFn: () =>
      debouncedSearch.trim()
        ? vehicleService.searchVehicle(debouncedSearch)
        : vehicleService.getAll({ page: 1, limit: 10 }),
  });

  const createMutation = useMutation({
    mutationFn: vehicleService.newVehicle,
    onSuccess: () => {
      queryClient.invalidateQueries(["vehicles"]);
      resetForm();
      setMode("preview");
      alert("¡Vehículo registrado con éxito!");
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data) => vehicleService.updateVehicle(data.id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(["vehicles"]);
      setMode("preview");
      alert("¡Vehículo actualizado!");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: vehicleService.deleteVehicle,
    onSuccess: () => {
      queryClient.invalidateQueries(["vehicles"]);
      resetForm();
      setMode("preview");
      alert("Vehículo eliminado con éxito");
    },
  });

  const resetForm = () => {
    setVehicleData({
      id: null,
      name: "",
      plate: "",
      brand: "",
      year: "",
      status: "bueno",
      statusLabel: "",
      description: "",
      lastServiceDate: "",
      mileage: "",
      gpsStatus: "",
      location: "",
      updatedAt: "",
    });
  };

  const handleInputChange = (field, value) => {
    setVehicleData((prev) => ({ ...prev, [field]: value }));
    if (error) setError(false);
  };

  const handleOpenCreate = () => {
    resetForm();
    setMode("create");
  };

  const handleSelectVehicle = (vehicle) => {
    setVehicleData(vehicle);
    setMode("preview");
  };

  const handleEditVehicle = (vehicle) => {
    setVehicleData(vehicle);
    setMode("edit");
  };

  const handleSave = () => {
    if (!vehicleData.name || !vehicleData.description || !vehicleData.plate) {
      setError(true);
      setTimeout(() => setError(false), 3000);
      return;
    }

    const dataToSave = {
      ...vehicleData,
      updatedAt: new Date().toISOString(),
      statusLabel:
        vehicleData.status === "bueno"
          ? "Bueno/En uso"
          : vehicleData.status === "regular"
            ? "Medio/En reparación"
            : "Malo/Sin Uso",
    };

    vehicleData.id
      ? updateMutation.mutate(dataToSave)
      : createMutation.mutate(dataToSave);
  };

  const handleDelete = (id) => {
    if (window.confirm("¿Estás seguro de eliminar este vehículo?")) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <Card className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* LISTADO */}
        <div className="space-y-4 max-h-[80vh] overflow-y-auto pr-2">
          <Input
            placeholder="Buscar por placa, nombre o marca..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <Button
            onClick={handleOpenCreate}
            className="w-full bg-sky-600 hover:bg-sky-700 text-white"
          >
            Nuevo Registro
          </Button>

          {isLoading ? (
            <p className="text-center py-4">Cargando...</p>
          ) : vehicles.length ? (
            vehicles.map((v) => (
              <div
                key={v.id}
                onClick={() => handleSelectVehicle(v)}
                className={`cursor-pointer rounded-lg mb-3 transition-all ${
                  vehicleData.id === v.id
                    ? "ring-2 ring-blue-500 shadow-md scale-[1.02]"
                    : "hover:bg-gray-50"
                }`}
              >
                <CardVehicle vehicle={v} />
              </div>
            ))
          ) : (
            <p className="text-center text-gray-400">No hay resultados</p>
          )}
        </div>

        <div className="md:col-span-2">
          {mode === "create" && (
            <NewVehicleRegistration
              formData={vehicleData}
              onChange={handleInputChange}
              onSave={handleSave}
              onCancel={() => setMode("preview")}
              showAlert={error}
            />
          )}

          {mode === "edit" && (
            <CardEditionVehicle
              formData={vehicleData}
              onChange={handleInputChange}
              onSave={handleSave}
              onCancel={() => setMode("preview")}
              showAlert={error}
            />
          )}

          {mode === "preview" &&
            (vehicleData.id ? (
              <PreviewCardEdition
                vehicle={vehicleData}
                onEdit={handleEditVehicle}
                onDelete={() => handleDelete(vehicleData.id)}
              />
            ) : (
              <Card className="p-8 text-center">
                <p className="text-gray-500">
                  Selecciona un vehículo de la lista
                </p>
              </Card>
            ))}
        </div>
      </div>
    </Card>
  );
};

export default PrincipalEditionVehicle;
