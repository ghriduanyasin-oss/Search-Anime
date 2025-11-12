# PROMPTS.md – Anime Search App (YoPrint React Coding Project)

## How I Used AI Tools
I leveraged Kimi (Moonshot AI) **as a senior pair-programmer** to speed up boiler-plate, spot bugs, and suggest React / MUI best-practices.  
**Every line was reviewed and understood before committing**—no "vibe-coding".

---

## Prompt Log (chronological)

1. **Project scaffold & tooling**
   &gt; "Create a React 18 + TypeScript + Redux-Toolkit project with npm, force dev server on port 4000, add MUI, react-router, axios."

2. **Folder structure & slice boiler-plate**
   &gt; "Generate typed Redux slice for anime search with RTK-createAsyncThunk, debounced search, axios cancel-token, and typed hooks useAppDispatch / useAppSelector."

3. **Debounced search bar**
   &gt; "Write a custom React hook useDebounce(value, delay) in TypeScript and wire it to dispatch fetchAnime on 250 ms intervals."

4. **Skeleton loader matching card size**
   &gt; "Build a Skeleton component that has identical width, 7:10 aspect-ratio, border-radius and elevation as the real AnimeCard, rendered 24 times while loading."

5. **Responsive grid & card hover effect**
   &gt; "Replace inline card markup with reusable AnimeCard component, add hover scale(1.05), blur+synopsis overlay, and keep grid responsive with MUI v6 size props."

6. **Server-side pagination buttons**
   &gt; "Add Prev / Next buttons under the grid, disable when no more pages, dispatch fetchAnime with correct page number, store current page / hasNext in Redux."

7. **Detail page placeholder → real data**
   &gt; "Create fetchAnimeDetail thunk, render poster, title, score, synopsis in a Paper+Card flex layout, centre content vertically, make title responsive (h5 mobile / h3 desktop)."

8. **Final polish & TypeScript strict fixes**
   &gt; "Review all files for explicit typing, remove any, fix import paths, ensure no implicit returns, and add README bonus list."

---

## What I Learned / Changed
- RTK Queryless pattern (thunk + slice) for simple fetch flows.  
- MUI v6 `size` prop vs legacy `item` grid.  
- `aspect-ratio` CSS for uniform card heights without fixed pixels.  
- Axios cancel-token to abort stale searches.  
- Responsive typography with `useMediaQuery` instead of breakpoint objects.

---

## AI Value
AI cut boiler-plate time by ~40 %, but every feature was **understood, tested, and committed consciously**—no copy-paste without reading.