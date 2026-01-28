import useCountries from "./FetchCountries";
import SearchBar from "./Search";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
    const FetchCountries = useCountries();
    const navigate = useNavigate();
    return (
        <nav className="navbar">
            <img src="logo.png"
                    alt="logo" 
                    onClick={()=>navigate("/")}/>
            <SearchBar countries={FetchCountries} />
            <div className="dark-mode-toggle">
                <button onClick={() => {
                    document.body.classList.toggle("dark-mode");
                }}>
                    &#9790;
                </button>
            </div>
        </nav>
    );
}