const Inicio = [
    {
        type: "image",
        src: "./img/user.webp",
        alt: "Foto de Byron Aros",
        className: "w-48 h-48 rounded-full mx-auto mb-8 mt-8",
    },
    {
        type: "text",
        text: [
            {
                content: "Hola, soy Byron Aros",
                variant: "h1",
                className: "mb-8",
            },{
                content: "Ingeniero en informática, desarrollador Full Stack, apacionado por la tecnología y ahora Docente en Duoc UC",
                variant: "h2",
            },
            {
                content: "Este es un pequeño vistaso a las cosas que e hecho a lo largo de mi carrera",
            },
            {
                content: "desde que estudiaba hasta hoy que soy docente"
            }
        ]
    },
    {
        type: "links",
        links: [
            {
                href: "https://www.linkedin.com/in/byron-aros-rosaraya/",
                label: "LinkedIn",
                className: "text-blue-600 hover:underline mr-4"
            },
            {
                href: "",
                label: "GitHub",
                className: "text-gray-800 hover:underline"
            }
        ]
    }
];

export default Inicio;