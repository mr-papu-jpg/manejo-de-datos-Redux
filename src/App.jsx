import React from 'react';
import { useSelector } from 'react-redux';
import FormularioTareas from './components/componente';


function App() {
    const listaDeTareas = useSelector(state => state.tareasData.tareas);


    return (
        <>
            <div>
                <h2>Mi lista de Tareas Redux</h2>
                <FormularioTareas/>
                <ul>
                    {listaDeTareas.map(tarea =>(
                        <li key={tarea.id}>
                            {tarea.texto}
                            {tarea.completada ? '(completada)' : '(pendiente)'}
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}

export default App
