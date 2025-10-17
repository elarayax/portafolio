const Proyectos = [
    {
        type: "text",
        text: [
            {
                content: "Proyectos",
                variant: "h2",
                className: "text-2xl font-bold mb-4",
            },
        ]
    },{
        type: "cards",
        cards: [
            {
                card:[
                    {
                        type: "image",
                        src: "./img/proyecto1.png",
                        alt: "Proyecto 1",
                        className: "w-full h-48 object-cover",
                    },
                    {
                        type: "text",
                           content: "Oculus Administrator",
                        variant: "h3",
                        className: "text-lg font-bold mb-2",
                    },
                    {
                        type: "text",
                        content: "Sistema de gestion de ventas e inventario para ópticas",
                        variant: "p",
                        className: "text-lg font-bold mb-2",
                    },
                ],
            },
            {
                card:[
                    {
                        type: "image",
                        src: "./img/proyecto2.png",
                        alt: "Proyecto 2",
                        className: "w-full h-48 object-cover",
                    },
                    {
                        type: "text",
                        content: "Etiquetaneitor Z",
                        variant: "h3",
                        className: "text-lg font-bold mb-2",
                    },
                    {
                        type: "text",
                        content: "Sistema de impresión de etiquetas que combina SAP con Django",
                        variant: "p",
                        className: "text-lg font-bold mb-2",
                    },
                ],
            },
            {
                card:[
                    {
                        type: "image",
                        src: "./img/proyecto2.png",
                        alt: "Proyecto 2",
                        className: "w-full h-48 object-cover",
                    },
                    {
                        type: "text",
                        content: "Chunchunmaru",
                        variant: "h3",
                        className: "text-lg font-bold mb-2",
                    },
                    {
                        type: "text",
                        content: "Sistema de cartelería digital usando una página PHP y Raspberry Pi",
                        variant: "p",
                        className: "text-lg font-bold mb-2",
                    },
                ],
            },
            
        ]
    },{
        type: "text",
        text: [
            {
                content: "Estos son solo algunos, muchos no se donde están o no puedo mostrarlos por temas de confidencialidad, pero en mi github hay más , por si quieres revisar",
                variant: "p",
                className: "mt-4",
            },
        ]
    },
];

export default Proyectos;