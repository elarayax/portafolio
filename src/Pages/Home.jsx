import React from "react";
import Section from "../components/templates/Section";
import Inicio from "../Data/Inicio";
import Proyectos from "../Data/Proyectos";

function Home() {
    return (
        <>
            <Section content={Inicio}/>
            <Section content={Proyectos} />
        </>
    );
}
export default Home;