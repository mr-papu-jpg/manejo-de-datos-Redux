import { AGREGAR_TAREA } from './actions';

const estadoInicial ={
    tareas: []
};

export function tareasReducer(state= estadoInicial, action){
    switch(action.type){
        case AGREGAR_TAREA:
            const nuevaTarea = action.payload;

            return {
                ... state,
                tareas: [... state.tareas, nuevaTarea]
            };

        default: return state;
    }
}
