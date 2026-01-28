import CountryGrid from "../component/CountryGrid";
import SearchBar from "../component/Search";
import useCountries from "../component/FetchCountries";

export default function Home() {
    const countries = useCountries();

    return (
      <div className="hero">
        <h1> <img src="world.png" alt="world logo" style={
          { width: '90px' ,height:"90px", verticalAlign: 'middle', marginRight: '10px' }
        } /> Exlpore world</h1>
        <p>Discover information about any country</p>
        <SearchBar countries={countries} className="search--nav"/>
        <div className="content">
          <CountryGrid countries={countries}/>  
        </div>
      </div>
    );
  }