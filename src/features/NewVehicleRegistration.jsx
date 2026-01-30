import React from "react";
import { Card, Button, Select, Input, Alert } from "../shared/components/ui";

const NewVehicleRegistration = ({
  formData,
  onChange,
  onSave,
  onCancel,
  showAlert,
  isLoading = false,
  isSaving = false,
}) => {
  const statusOptions = [
    { value: "bueno", label: "Bueno/En uso" },
    { value: "regular", label: "Medio/En reparación" },
    { value: "malo", label: "Malo/Sin Uso" },
  ];

  const gpsOptions = [
    { value: "activo", label: "Activo" },
    { value: "inactivo", label: "Inactivo" },
    { value: "error", label: "Con error" },
  ];

  const handleLocalChange = (field, value) => {
    onChange(field, value);
  };

  return (
    <div className="max-w-4xl mx-auto relative">
      {showAlert && (
        <div className="absolute -top-12 right-0 z-50 w-72 transition-all">
          <Alert
            type="danger"
            className="bg-red-600 text-white shadow-xl border-none"
          >
            Por favor, completa todos los campos requeridos (*)
          </Alert>
        </div>
      )}

      <Card className="p-6 space-y-6">
        <h2 className="text-xl font-bold text-slate-800 mb-4">
          {formData?.id ? "Editar Vehículo" : "Nuevo Registro de Vehículo"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="font-medium text-left">
              Nombre de la unidad: *
            </label>
            <Input
              value={formData?.name || ""}
              onChange={(e) => handleLocalChange("name", e.target.value)}
              placeholder="Ej: Camión 01"
              className="w-full"
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Placa: *</label>
            <Input
              value={formData?.plate || ""}
              onChange={(e) => handleLocalChange("plate", e.target.value)}
              placeholder="Ej: ABC-123"
              className="w-full"
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Marca:</label>
            <Input
              value={formData?.brand || ""}
              onChange={(e) => handleLocalChange("brand", e.target.value)}
              placeholder="Ej: Toyota"
              className="w-full"
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Año:</label>
            <Input
              type="number"
              value={formData?.year || ""}
              onChange={(e) => handleLocalChange("year", e.target.value)}
              placeholder="Ej: 2022"
              className="w-full"
              min="1900"
              max={new Date().getFullYear() + 1}
              disabled={isLoading}
            />
          </div>

          <div className="md:col-span-2">
            <label className="block mb-1 font-medium">Descripción: *</label>
            <Input
              value={formData?.description || ""}
              onChange={(e) => handleLocalChange("description", e.target.value)}
              placeholder="Breve descripción del vehículo"
              className="w-full"
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Fecha último servicio:
            </label>
            <Input
              type="date"
              value={formData?.lastServiceDate || ""}
              onChange={(e) =>
                handleLocalChange("lastServiceDate", e.target.value)
              }
              className="w-full"
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Kilometraje:</label>
            <Input
              type="number"
              value={formData?.mileage || ""}
              onChange={(e) => handleLocalChange("mileage", e.target.value)}
              placeholder="Ej: 50000"
              className="w-full"
              min="0"
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Ubicación:</label>
            <Input
              value={formData?.location || ""}
              onChange={(e) => handleLocalChange("location", e.target.value)}
              placeholder="Ej: Almacén central"
              className="w-full"
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Estado del vehículo:
            </label>
            <Select
              options={statusOptions}
              value={
                statusOptions.find((opt) => opt.value === formData?.status) ||
                statusOptions[0]
              }
              onChange={(opt) => handleLocalChange("status", opt.value)}
              placeholder="Selecciona estado"
              className="w-full"
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Estado GPS:</label>
            <Select
              options={gpsOptions}
              value={gpsOptions.find(
                (opt) => opt.value === formData?.gpsStatus,
              )}
              onChange={(opt) => handleLocalChange("gpsStatus", opt.value)}
              placeholder="Selecciona estado GPS"
              className="w-full"
              disabled={isLoading}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t">
          <Button
            variant="twoTone"
            onClick={onCancel}
            className="w-full"
            disabled={isLoading}
          >
            Cancelar
          </Button>
          <Button
            variant="solid"
            onClick={onSave}
            className="w-full bg-sky-600 hover:bg-sky-700"
            loading={isSaving}
            disabled={isLoading}
          >
            {formData?.id ? "Actualizar Vehículo" : "Guardar Nuevo"}
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default NewVehicleRegistration;
