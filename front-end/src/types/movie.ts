export type Movie = {
  id: number;
  title: string;
  year: number;
  rating: number;
  totalReviews?: number;
  externalRating?: number | null;
  color: string;
  poster: string | null;
  synopsis: string;
  genre: string;
  duration: number;
  director: string;
};