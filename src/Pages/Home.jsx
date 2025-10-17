import React from "react";
import Section from "../components/templates/Section";
import Inicio from "../Data/Inicio";
import Proyectos from "../Data/Proyectos";
import Trabajos from "../Data/Trabajos";

function Home() {
    return (
        <>
            <Section content={Inicio}/>
            <Section content={Proyectos} />
            <Section content={Trabajos} />
        </>
    );
}
export default Home;