import { useNavigate } from "react-router-dom";
export default function CountryGrid({countries}) {
    //RANDER A RANDOM 4 COUNTRIES AS A GRID
    const randomCountries = countries.sort(() => 0.5 - Math.random()).slice(0, 4);
    const navigate = useNavigate();
    
    return (
        <div className="country-grid">
            {randomCountries.map((country) => (
                <div key={country.cca3} className="country-card" onClick={() => navigate(`/country/${country.cca3}`)}>
                    <img src={country.flags.svg} alt={`Flag of ${country.name.common}`} width="100" />
                    <h3>{country.name.common}</h3>
                    <p>Capital: {country.capital ? country.capital[0] : 'N/A'}</p>
                    <p>Region: {country.region}</p>
                    <p>Population: {country.population.toLocaleString()}</p>
                </div>
            ))}
        </div>
    );
}