import { useNavigate, useParams } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import useCountries from "../component/FetchCountries";
import "leaflet/dist/leaflet.css";
import { Icon } from "leaflet";

export default function CountryDetails() {
  const countries = useCountries();
  const { cca3 } = useParams();
  const navigat = useNavigate();

  if (!countries.length) {
    // still loading
    return <div>Loading country data...</div>;
  }

  const country = countries.find((c) => c.cca3 === cca3);

  if (!country) {
    return <div>Country not found</div>;
  }

  const lat = country.latlng?.[0] || 0;
  const lng = country.latlng?.[1] || 0;

  const customIcon = new Icon({
    iconUrl: country.flags?.png || '',
    iconSize: [25, 15],
  });

  function ChangeView({ center, zoom }) {
    const map = useMap();
    map.setView(center, zoom);
    return null;
  }

  return (
    <div className="details-card">
      <div className="back">
        <button onClick={() => navigat("/")}>
          &#8592; Back
        </button>
      </div>
      <div className="country">
        <img src={country.flags.png} alt="country IMG" />
        <h2>{country.name.common}</h2>
        <p>
          Official Name : <strong>{country.name.official}</strong>
        </p>
        <p>Region : <strong>{country.region}</strong> </p>
      </div>
      <div className="country-details">
        <div className="box">
          <span>
            Pupulation: {country.population.toLocaleString()}</span>
          <span>
            Capital: {country.capital ? country.capital[0] : 'N/A'}</span>
          <span>
            Area: {country.area.toLocaleString()} km²</span>
          <span>
            Languages: {country.languages ? Object.values(country.languages).join(", ") : 'N/A'}</span>
        </div>
        <div className="map-box">
          <MapContainer
            center={[lat, lng]}
            zoom={5}
            style={{width: "100% ", height: "400px"}}
          >
            <ChangeView center={[lat, lng]} zoom={5} />

            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
            <Marker position={[lat, lng]} icon={customIcon}>
              <Popup>
                {country.name.common}
              </Popup>
            </Marker>
          </MapContainer>
        </div>
        <div className="neighbors">
          <h3>Neighboring Countries:</h3>
          {country.borders.length > 0 ? (
            //unorder list of neighboring countries
            <ul>
              {country.borders.map((cca3) => {

              const neighbor = countries.find((c) => c.cca3 === cca3);

              if (!neighbor) return null;
              return (
                <li key={neighbor.cca3} className="neighbor">
                  {neighbor.name.common}
                </li>
              );

              })}
            </ul>
            ) : (
            <div className="neighbor">No neighboring countries</div>
          )
          }
        </div>
      </div>
    </div>
  );
}
