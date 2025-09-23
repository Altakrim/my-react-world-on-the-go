// function Countries (){
//     return(
//         <div>

//         </div>
//     )
// }
// export default Countries;

// // -----------
// const Countries = () =>{
//     return(
//         <div>

//         </div>
//     )
// }
// export default Countries;

import React, { use, useState } from 'react';
import Country from './Countries/Country/Country';
import './Countries.css'




const Countries = ({CountriesPromise}) => {
    const [visitedCountries, setVisitedCountries] = useState([])
    const [visitedFlags, setVisitedFlags] = useState([])

    const handleVisitedCounties = (country) => {
        // console.log("Handle Visited Country Clicked",country);
        const nweVisitedCounties = [...visitedCountries, country];
        setVisitedCountries(nweVisitedCounties);
    }

    const handleVisitedFlag =() => {
        console.log("falg need to be added")
    }

    const CountriesData = use (CountriesPromise);
    const Countries = CountriesData.Countries;
    // console.log(Countries);

    return (
        <div>
            <h1>In the Countries: {Countries.length}</h1>
            <h2>Total Country Visited: {visitedCountries.length}</h2>
            <ol>
                {
                    visitedCountries.map(country => <li>
                        key = {country.cca3.cca3}
                        {country.name.common}</li>)
                }
            </ol>
           <div className='Countries'>
                        {
                Countries.map( country => <Country 
                    key={country.cca3.cca3} 
                    country={country}
                    handleVisitedCounties = {handleVisitedCounties}
                    handleVisitedFlag ={handleVisitedFlag}
                    ></Country> )
            }

           </div>
        </div>
    );
};

export default Countries;