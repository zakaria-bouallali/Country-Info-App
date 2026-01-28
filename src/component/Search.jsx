import {useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar({countries}){
    const [searchTerm, setSearchTerm] = useState("");
    const [isSearching, setIsSearching] = useState(false);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const navigate = useNavigate();

    function handleSearch(country){
        navigate(`/country/${country.cca3}`);
        setSearchTerm("");
        setIsSearching(false);
        setHighlightedIndex(-1);
    }
    
    const filteredCountries = countries.filter((country) =>(
        country.name.common.toLowerCase().startsWith(searchTerm.toLowerCase())
        )).slice(0, 5);
        
        return (
        <div className="search-bar">
            <input type="text" 
                placeholder="&#128269; Search for a country..."
                value={searchTerm}
                onChange={(e) => {setSearchTerm(e.target.value);
                                  setHighlightedIndex(-1);
                                  setIsSearching(true);
                }}
                onFocus={() => {setIsSearching(true)
                                setHighlightedIndex(-1);}}
                onBlur={() => setTimeout(() => setIsSearching(false), 200)}
                onKeyDown={(e) => {
                    if(!filteredCountries.length) return;
                    if (e.key === "Enter" && filteredCountries.length > 0) {
                        e.preventDefault();
                        handleSearch(filteredCountries[highlightedIndex >= 0 ? highlightedIndex : 0]);
                    }
                    if(e.key === "ArrowDown" && filteredCountries.length > 0){
                        e.preventDefault();
                        setHighlightedIndex((prevIndex) => 
                        prevIndex < filteredCountries.length - 1 ? prevIndex + 1 : 0
                        );
                    }
                    if(e.key === "ArrowUp" && filteredCountries.length > 0){
                        e.preventDefault();
                        setHighlightedIndex((prevIndex) => 
                        prevIndex > 0 ? prevIndex - 1 : filteredCountries.length - 1
                        );
                    }
                }}
            />

            {isSearching && searchTerm && filteredCountries.length>0 &&(
                <ul>
                {filteredCountries.map((country, index) => (
                    <li key={country.cca3} 
                        className={highlightedIndex === index ? "highlighted" : ""}
                        onMouseEnter={() => setHighlightedIndex(index)}
                        onClick={() => handleSearch(country)}
                    >
                        {country.name.common}
                    </li>
                ))
                
                }
            </ul>
            )
            }
        </div>

    );
}