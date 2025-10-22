import BasicExample from "./Card";
import PaginateComponents from "./PaginateComponents";

function MoviesListPage({ movies, getPage, pageCount }) {
  return (
    <>
      <BasicExample movies={movies} />
      {movies.length >= 1 ?(<PaginateComponents getPage={getPage} pageCount={pageCount} />): null}
    </>
  );
}

export default MoviesListPage;
