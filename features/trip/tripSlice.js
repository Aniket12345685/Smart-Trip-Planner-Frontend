import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

// FETCH ALL
export const fetchTrips = createAsyncThunk(
  "trip/fetch",
  async () => {
    const res = await api.get("/api/trips");
    return res.data;
  }
);

// ADD
export const addTrip = createAsyncThunk(
  "trip/add",
  async (data) => {
    const res = await api.post("/api/trips", data);
    return res.data;
  }
);

// DELETE
export const deleteTrip = createAsyncThunk(
  "trip/delete",
  async (id) => {
    await api.delete(`/api/trips/${id}`);
    return id;
  }
);

// UPDATE
export const updateTrip = createAsyncThunk(
  "trip/update",
  async ({ id, updatedTrip }) => {
    const res = await api.put(
      `/api/trips/${id}`,
      updatedTrip
    );

    return res.data;
  }
);

const tripSlice = createSlice({
  name: "trip",

  initialState: {
    trips: [],
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      // FETCH
      .addCase(fetchTrips.fulfilled, (state, action) => {
        state.trips = action.payload;
      })

      // ADD
      .addCase(addTrip.fulfilled, (state, action) => {
        state.trips.push(action.payload);
      })

      // DELETE
      .addCase(deleteTrip.fulfilled, (state, action) => {
        state.trips = state.trips.filter(
          (trip) => trip.id !== action.payload
        );
      })

      // UPDATE
      .addCase(updateTrip.fulfilled, (state, action) => {
        const index = state.trips.findIndex(
          (trip) => trip.id === action.payload.id
        );

        if (index !== -1) {
          state.trips[index] = action.payload;
        }
      });
  },
});

export default tripSlice.reducer;