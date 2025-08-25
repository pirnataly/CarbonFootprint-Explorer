import { Suspense } from 'react';
import './App.css';
import CountriesList from './components/countries/CountriesList';
import { fetchCountries } from './service/fetchCountries';
import Loading from './ui/Loading';

function App() {
  return (
    <div>
      <Suspense fallback={<Loading />}>
        <CountriesList fetchPromise={fetchCountries()} />
      </Suspense>
    </div>
  );
}

export default App;
