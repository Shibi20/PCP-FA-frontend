import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Loader from '../components/Loader.jsx';
import PlacementForm from '../components/PlacementForm.jsx';
import PlacementTable from '../components/PlacementTable.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { usePlacement } from '../context/PlacementContext.jsx';

const allowed = ['students', 'companies', 'drives', 'applications', 'rounds'];

const PlacementResourcePage = () => {
  const { resource = 'students' } = useParams();
  const [query, setQuery] = useState('');
  const { items, pagination, loading, error, loadResource, saveResource, removeResource } = usePlacement();
  const current = allowed.includes(resource) ? resource : 'students';

  useEffect(() => {
    loadResource(current, { page: 1, limit: 10 });
  }, [current]);

  const submit = async (payload) => {
    await saveResource(current, payload);
    await loadResource(current, { page: 1, limit: pagination.limit });
  };

  const changePage = (page) => loadResource(current, { q: query, page, limit: pagination.limit });

  return (
    <main className="page">
      <div className="page-head">
        <h1>{current[0].toUpperCase() + current.slice(1)}</h1>
      </div>
      <SearchBar value={query} onChange={setQuery} onSearch={() => loadResource(current, { q: query, page: 1, limit: 10 })} />
      <PlacementForm resource={current} onSubmit={submit} />
      {loading && <Loader />}
      <ErrorMessage message={error} />
      <PlacementTable resource={current} items={items} onDelete={(id) => removeResource(current, id)} />
      <div className="pagination">
        <button data-testid="prev-page-btn" type="button" disabled={pagination.page <= 1} onClick={() => changePage(pagination.page - 1)}>Previous</button>
        <span>Page {pagination.page} of {pagination.pages || 1}</span>
        <button data-testid="next-page-btn" type="button" disabled={pagination.page >= pagination.pages} onClick={() => changePage(pagination.page + 1)}>Next</button>
      </div>
    </main>
  );
};

export default PlacementResourcePage;
