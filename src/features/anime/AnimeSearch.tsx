import { useEffect, useState } from 'react';

import { Grid, Card, CardMedia, CardContent, Typography, Stack, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useDebounce } from '../../hooks/useDebounce';
import { fetchAnime } from './animeSlice';
import SearchBar from '../../components/SearchBar';
import SkeletonLoader from '../../components/SkeletonLoader';
import { useAppDispatch, useAppSelector } from '../../app/hooks';

export default function AnimeSearch() {
  const [query, setQuery] = useState('');
  const dq = useDebounce(query);
  const dispatch = useAppDispatch();
  const { items, loading, error, page, hasNext } = useAppSelector((s) => s.anime);
  const nav = useNavigate();

  useEffect(() => {
    if (dq.trim()) dispatch(fetchAnime({ query: dq, page: 1 }));
  }, [dq, dispatch]);

  return (
    <>
      <SearchBar value={query} onChange={setQuery} />
      {error && <Typography color="error">{error}</Typography>}
      {loading && <SkeletonLoader />}
      {!loading && items.length === 0 && dq && (
        <Typography>No results for “{dq}”</Typography>
      )}
      <Grid container spacing={2} mt={1}>
        {items.map((a) => (
          <Grid size = {{xs:6, sm:4, md:3}} key={a.mal_id}>
            <Card onClick={() => nav(`/anime/${a.mal_id}`)} sx={{ cursor: 'pointer' }}>
              <CardMedia component="img" height="220" image={a.images.webp.image_url} alt={a.title} />
              <CardContent>
                <Typography noWrap>{a.title}</Typography>
                <Typography variant="body2">Score: {a.score}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Stack direction="row" justifyContent="center" spacing={2} mt={3}>
      <Button
        disabled={page === 1}
        onClick={() => dispatch(fetchAnime({ query: dq, page: page - 1 }))}
      >
        Prev
      </Button>
      <Typography alignSelf="center">Page {page}</Typography>
      <Button
        disabled={!hasNext}
        onClick={() => dispatch(fetchAnime({ query: dq, page: page + 1 }))}
      >
        Next
      </Button>
    </Stack>
    </>
  );
}