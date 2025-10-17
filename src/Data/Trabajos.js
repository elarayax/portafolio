const Inicio = [
    {
        type: "text",
        text: [
            {
                content: "Experiencia Laboral",
                variant: "h2",
                className: "text-2xl font-bold mb-4",
            },{
                content: "Estos son los lugares en los que he trabajado",
                variant: "h2",
                className: "mb-4 text-lg",
            }
        ]
    },
    {
        type: "cardList",
        cards: [
            {
                card:[
                    {
                        type: "image",
                        src: "./img/LogoDuoc.webp",
                        alt: "Duoc UC",
                        className: "w-100 h-48 object-cover mb-4",
                    },
                    {
                        type: "text",
                        content: "Docente Fullstack",
                        variant: "h3",
                        className: "text-lg font-bold mb-2",
                    },
                    {
                        type: "text",
                        content: "Marzo 2025 - Presente",
                        variant: "p",
                        className: "text-lg font-bold mb-2",
                    },
                    {
                        type: "text",
                        content: "Imparto clases de desarrollo Fullstack, enseñando en el Backend Spring Boot, haciendo pruebas unitarias y creación de apis y en el Frontend Tecnolodías web modernas con React.",
                        variant: "p",
                    },
                ]
            },
            {
                card:[
                    {
                        type: "image",
                        src: "./img/LogoSoaint.webp",
                        alt: "Duoc UC",
                        className: "w-100 h-48 object-cover mb-4",
                    },
                    {
                        type: "text",
                        content: "Consultor técnico Junior",
                        variant: "h3",
                        className: "text-lg font-bold mb-2",
                    },
                    {
                        type: "text",
                        content: "Julio 2021 - Marzo 2024",
                        variant: "p",
                        className: "text-lg font-bold mb-2",
                    },
                    {
                        type: "text",
                        content: "Trabajé como desarrollador para el cliente coopeuch, participando en el día a día en el sitio público y privado realizando cambios, desarrollos, mantenciones y nuevas funcionalidades",
                        variant: "p",
                    },
                ]
            }
        ]
    },
];

export default Inicio;