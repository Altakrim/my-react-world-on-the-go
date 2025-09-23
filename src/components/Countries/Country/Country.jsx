import React, { Component, useState } from 'react'
// import Countries from './Countries/Countries'
import ',/country.css'


const Country =({ country, handleVisitedCounties, handleVisitedFlag }) =>{
  // console.log(country.population.population);
  const [visited, setVisited] = useState(false)

  const handleVisited = () =>{
    // console.log("button Clicked")
    // setVisited(true)

  //   if(visited){
  //     setVisited(false)
  //   }
  //   else{
  //     setVisited(true);
  //   }
  // 

  // setVisited(visited ? false : true);

  setVisited(!visited)
  handleVisitedCounties(country)
}

    return (
      <div className={`country ${visited &&  'country-visited'}` }>
        {/* ClassName = {`country border-lg text-center ${visited ? 'country-visited' : 'country-not-visited' }`} */}
        <img src={country.flags.flags.png} alt={country.flags.flags.png} />
        <h3>Name: {country.name.common}</h3>
        <p>Population : {country.population.population}</p>
        <p>Area: {country.area.area} {
        country.area.area > 300000 ? "Big Country" : "Small Country"
          }</p>

          <button onClick={handleVisited}>
            {visited ? "Visited" : " Not Visited"}
           </button>
           <button onClick={handleVisitedFlag}>Add Visited Flag</button>
      </div>
    )
  };


export default Country
