import useSWR from "swr";
import fetcher from "@/lib/fetcher";
import { MovieListType } from "@/types/api";

const useMovieList = () => {
  const { data, error, isLoading } = useSWR<MovieListType[]>(
    "/api/movies",
    fetcher,
    {
      revalidateIfStale: false,
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    }
  );

  return { data, error, isLoading };
};

export default useMovieList;
