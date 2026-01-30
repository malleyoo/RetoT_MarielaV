import React from "react";
import { Card, Img } from "../shared/components/ui";

const CardVehicle = ({ vehicle }) => {
  if (!vehicle) return null;

  return (
    <div className="w-full">
      <Card className="flex flex-row gap-4 p-4 hover:shadow-md transition-shadow">
        <div className="flex-shrink-0">
          <img
            src={
              vehicle.image ||
              "https://via.placeholder.com/100x80?text=No+Image"
            }
            alt={vehicle.name}
            className="w-24 h-20 rounded-lg object-cover bg-gray-100"
          />
        </div>

        <div className="flex-grow space-y-1 text-sm">
          <h3 className="text-base font-bold text-slate-800 truncate">
            {vehicle.name || "Sin nombre"}
          </h3>

          <div className="grid grid-cols-2 gap-x-2 text-slate-500 italic">
            <p>
              <span className="font-semibold not-italic text-slate-700">
                Placa:
              </span>{" "}
              {vehicle.plate || "N/A"}
            </p>
            <p>
              <span className="font-semibold not-italic text-slate-700">
                Año:
              </span>{" "}
              {vehicle.year || "N/A"}
            </p>
          </div>

          <p className="text-slate-500">
            <span className="font-semibold text-slate-700">Marca:</span>{" "}
            {vehicle.brand || "N/A"}
          </p>

          <div className="pt-1">
            <span
              className={`inline-block px-2 py-0.5 text-[10px] font-bold uppercase rounded-full ${
                vehicle.status === "bueno"
                  ? "bg-green-100 text-green-700"
                  : vehicle.status === "regular"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
              }`}
            >
              {vehicle.statusLabel || "Sin definir"}
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CardVehicle;
