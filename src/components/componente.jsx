import { useState } from "react";
import { useDispatch } from "react-redux";
import { agregarTarea } from './actions';

function FormularioTareas(){
    const [ inputTexto, setInputTexto ] = useState('');

    const dispatch = useDispatch();

    const handleAgregar= () => {
        if ( inputTexto.trim() === '' ) return;

        const accionConPayload = agregarTarea( inputTexto );

        dispatch(accionConPayload);

        setInputTexto('');
    };

    return(
        <div>
            <input
                type="text"
                value={inputTexto}
                onChange={(e)=> setInputTexto(e.target.value)}
                placeholder="Escribe una nueva tarea"
            />
            <button onClick={handleAgregar}>Agregar Tarea</button>
        </div>
    );
}

export default FormularioTareas;
