import { useParams } from 'react-router-dom';
import { Typography } from '@mui/material';

export default function AnimeDetail() {
  const { id } = useParams();
  return <Typography>Detail for anime #{id} – replace later</Typography>;
}