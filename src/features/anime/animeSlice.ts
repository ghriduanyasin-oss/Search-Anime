import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios, { Canceler } from "axios";
import { Anime, JikanResponse } from "../../types";

let cancel: Canceler;

export const fetchAnime = createAsyncThunk(
  'anime/fetchAnime',
  async ({ query, page }: { query: string; page: number }) => {
    if (cancel) cancel(); // cancel previous
    const source = axios.CancelToken.source();
    cancel = source.cancel;
    const { data } = await axios.get<JikanResponse>(
      `https://api.jikan.moe/v4/anime?q=${query}&page=${page}&limit=10`,
      { cancelToken: source.token }
    );
    return data;
  }
);

interface AnimeState {
    items: Anime[];
    loading: boolean;
    error: string | null;
    page: number;
    hasNext: boolean;
}

const initialState: AnimeState = {
    items: [],
    loading: false,
    error: null,
    page: 1,
    hasNext: false,
}

const aniemSlice = createSlice({
    name: 'anime',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAnime.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAnime.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload.data;
                state.hasNext = action.payload.pagination.has_next_page;
                state.page = action.meta.arg.page;
            })
            .addCase(fetchAnime.rejected, (state,action) => {
                state.loading = false;
                state.error = action.error.message ?? 'Network Error';
            })
            
    },
});

export default aniemSlice.reducer;