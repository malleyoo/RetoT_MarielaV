import React, { useState } from "react";
import { Card, Button } from "../shared/components/ui";
const PreviewCardEdition = ({ vehicle, onEdit, onDelete }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleConfirmDelete = () => {
    onDelete(vehicle.id);
    setIsOpen(false);
  };

  return (
    <>
      <Card className="relative">
        <div className="max-w-3xl mx-auto space-y-6 p-6">
          <h1 className="text-xl font-semibold text-center">{vehicle?.name}</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="font-medium">Imagen no encontrada</div>

            <div className="space-y-2 text-sm">
              <p>
                <span className="font-medium">Fecha último servicio:</span>
                {vehicle?.lastServiceDate}
              </p>
              <p>
                <span className="font-medium">Kilometraje:</span>
                {vehicle?.mileage} km
              </p>
              <p>
                <span className="font-medium">Estado del GPS:</span>
                {vehicle?.gpsStatus}
              </p>
              <p>
                <span className="font-medium">Ubicación:</span>
                {vehicle?.location}
              </p>
              <p>
                <span className="font-medium">Estado:</span>
                {vehicle?.statusLabel}
              </p>
              <p>
                <span className="font-medium">Última actualización:</span>
                {vehicle?.updatedAt}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button
              onClick={() => setIsOpen(true)}
              className="bg-slate-500 hover:bg-gray-400 text-white w-full"
            >
              Eliminar
            </Button>

            <Button
              onClick={() => onEdit(vehicle)}
              className="bg-sky-700 hover:bg-sky-800 text-white w-full"
            >
              Editar
            </Button>
          </div>
        </div>
      </Card>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50">
          <Card className="w-full max-w-md p-6">
            <div className="text-center space-y-4">
              <h3 className="text-lg font-bold">
                ¿Deseas eliminar este vehículo?
              </h3>

              <div className="flex gap-3">
                <Button
                  variant="twoTone"
                  onClick={() => setIsOpen(false)}
                  className="w-full"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleConfirmDelete}
                  className="bg-red-600 hover:bg-red-700 text-white w-full"
                >
                  Eliminar
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </>
  );
};

export default PreviewCardEdition;
