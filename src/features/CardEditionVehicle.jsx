import React from "react";
import { Card, Button, Select, Input, Alert } from "../shared/components/ui";

const CardEditionVehicle = ({
  formData,
  onChange,
  onSave,
  onCancel,
  showAlert,
}) => {
  const options = [
    { value: "bueno", label: "Bueno/En uso" },
    { value: "regular", label: "Medio/En reparación" },
    { value: "malo", label: "Malo/Sin Uso" },
  ];

  const requiredFields = ["name", "description", "mileage"];
  const isInvalid = (field) => {
    return showAlert && requiredFields.includes(field) && !formData?.[field];
  };

  return (
    <div className="max-w-3xl mx-auto relative">
      {showAlert && (
        <div className="absolute -top-12 right-0 z-50 w-80 animate-fade-in">
          <Alert className="bg-red-600 text-white border-none shadow-lg">
            Todos los campos obligatorios deben ser llenados
          </Alert>
        </div>
      )}

      <Card className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 font-medium">
              Nombre de la unidad:
            </label>
            <Input
              className={
                isInvalid("mileage")
                  ? "border-red-500 focus:border-red-600 focus:ring-red-500"
                  : ""
              }
              value={formData?.name || ""}
              onChange={(e) => onChange("name", e.target.value)}
              placeholder="Escribe el nombre"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Descripción:</label>
            <Input
              value={formData?.description || ""}
              onChange={(e) => onChange("description", e.target.value)}
              placeholder="Breve descripción"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Fecha último servicio:
            </label>
            <Input
              className={
                isInvalid("mileage")
                  ? "border-red-500 focus:border-red-600 focus:ring-red-500"
                  : ""
              }
              type="date"
              value={formData?.lastServiceDate || ""}
              onChange={(e) => onChange("lastServiceDate", e.target.value)}
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Ubicación:</label>
            <Input
              value={formData?.location || ""}
              onChange={(e) => onChange("location", e.target.value)}
              placeholder="Ubicación"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Kilometraje:</label>
            <Input
              className={
                isInvalid("mileage")
                  ? "border-red-500 focus:border-red-600 focus:ring-red-500"
                  : ""
              }
              type="number"
              value={formData?.mileage || ""}
              onChange={(e) => onChange("mileage", e.target.value)}
              placeholder="Kilometraje"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Estado del vehículo:
            </label>
            <Select
              options={options}
              value={options.find((opt) => opt.value === formData?.status)}
              onChange={(opt) => onChange("status", opt.value)}
              placeholder="Selecciona estado"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
          <Button variant="twoTone" onClick={onCancel} className="w-full">
            Cancelar
          </Button>
          <Button variant="solid" onClick={onSave} className="w-full">
            {formData?.id ? "Actualizar Vehículo" : "Guardar Nuevo"}
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default CardEditionVehicle;
