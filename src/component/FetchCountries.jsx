import axios from 'axios';
import { useEffect, useState } from 'react';

export default function useCountries() {
    const [countries, setCountries] =useState([]);
    useEffect(() => {
        axios.get(
            "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,cca3,latlng,languages,area,borders"
          )                    
        .then((response) => {
            setCountries(response.data);
            console.log('Fetched countries:', response.data);
        }).catch((error) => {
            console.error('Error fetching countries:', error);
        });
    }, []);
    return countries;
}