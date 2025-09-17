import React from "react";
import { useParams } from "react-router-dom";
function TvShow() {
    const params = useParams();
    return (
        <div>
            <h1>Tv Shows</h1>
            <h1>{params.id}</h1>
            <h1>{params.name}</h1>

        </div>
    )
}


export default TvShow;

