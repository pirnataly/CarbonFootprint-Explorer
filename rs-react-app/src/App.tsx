import { Suspense } from 'react';
import './App.css';
import CountriesList from './components/countries/CountriesList';
import { fetchCountries } from './service/fetchCountries';
import Loading from './ui/Loading';

function App() {
  const countriesPromise = fetchCountries();

  return (
    <div id={'app'}>
      <Suspense fallback={<Loading />}>
        <CountriesList countriesPromise={countriesPromise} />
      </Suspense>
    </div>
  );
}

export default App;
