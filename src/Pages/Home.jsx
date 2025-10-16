import React from "react";
import Section from "../components/organims/Section";
import Inicio from "../Data/Inicio";

function Home() {
    return (
        <>
            <div >
                <Section content={Inicio}/>
            </div>
        </>
    );
}
export default Home;