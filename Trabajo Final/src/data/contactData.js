export const initialContactState = [
    {
        nombre: 'Pepe',
        id: 1,
        ultima_conexion: 'Hoy 20:10',
        estado: 'Baila y se feliz que la vida es una.',
        no_leidos: 1,
        mensajes: [
            {
                autor: 'YO',
                contenido: "Hola!",
                estado: "VISTO",
                fecha: "Hoy a las 15:30"
            },
            {
                autor: 'Pepe',
                contenido: "Hola!",
                estado: "VISTO",
                fecha: "Hoy a las 16:30"
            },
            {
                autor: 'YO',
                contenido: "Que tal?",
                estado: "RECIBIDO",
                fecha: "Hoy a las 19:30"
            },
            {
                autor: 'Pepe',
                contenido: "Todo bien, ¿y vos?",
                estado: "RECIBIDO",
                fecha: "Hoy a las 20:10"
            }
        ]
    },
    {
        nombre: 'Maria',
        id: 2,
        ultima_conexion: 'Hoy 14:30',
        estado: 'Siempre de dia',
        no_leidos: 0,
        mensajes: [
            {
                autor: 'YO',
                contenido: "Hola!",
                estado: "VISTO",
                fecha: "Hoy a las 15:30"
            },
            {
                autor: 'Maria',
                contenido: "Hola!",
                estado: "VISTO",
                fecha: "Hoy a las 16:30"
            },
            {
                autor: 'YO',
                contenido: "sigsag?",
                estado: "RECIBIDO",
                fecha: "Hoy a las 19:30"
            }
        ]
    }
]