const API_URL = "http://localhost:3001/vehicles";

export const vehicleService = {
  getAll: async ({ page = 1, limit = 10 } = {}) => {
    const res = await fetch(`${API_URL}?_page=${page}&_limit=${limit}`);

    if (!res.ok) {
      throw new Error("Error al obtener vehículos");
    }

    return res.json();
  },

  searchVehicle: async (query) => {
    const res = await fetch(`${API_URL}?q=${query}`);
    return res.json();
  },

  filterByStatus: async (status) => {
    const res = await fetch(`${API_URL}?status=${status}`);
    return res.json();
  },

  getById: async (id) => {
    const res = await fetch(`${API_URL}/${id}`);
    return res.json();
  },

  newVehicle: async (vehicleData) => {
    const dataToSend = {
      ...vehicleData,
      id: vehicleData.id || Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dataToSend),
    });

    if (!res.ok) {
      throw new Error("Error al crear vehículo");
    }
    return res.json();
  },

  updateVehicle: async (id, vehicleData) => {
    const dataToSend = {
      ...vehicleData,
      updatedAt: new Date().toISOString(),
    };

    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dataToSend),
    });

    if (!res.ok) {
      throw new Error("Error al actualizar vehículo");
    }
    return res.json();
  },

  deleteVehicle: async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
  },
};
