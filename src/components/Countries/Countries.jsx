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

import React, { use } from 'react';


const Countries = ({CountriesPromise}) => {
    const CountriesData = use (CountriesPromise);
    const Countries = CountriesData.Countries;
    console.log(Countries);

    return (
        <div>
            <h1>In the Countries: {Countries.length}</h1>
        </div>
    );
};

export default Countries;