import { useMutation, useQueryClient } from "@tanstack/react-query";
import { vehicleService } from "../services/vehicleService";

export const useUpdateVehicle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => vehicleService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(["vehicles"]);
      alert("¡Vehículo actualizado con éxito!");
    },
    onError: (error) => {
      console.error("Error al actualizar:", error);
    },
  });
};
