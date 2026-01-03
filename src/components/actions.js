export const AGREGAR_TAREA = 'AGREGAR_TAREA';

export const agregarTarea = ( textoTarea ) =>{
    const tareaConId={
        id: Date.now(), //se genera un ID unico y simple
        texto: textoTarea,
        completada: false
    };

    return {
        type: AGREGAR_TAREA,
        payload: tareaConId
    };
};
