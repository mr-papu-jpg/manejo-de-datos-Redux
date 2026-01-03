import { createStore, combineReducers } from 'redux';
import { tareasReducer } from './components/reducer'

const rootReducer = combineReducers({
    tareasData: tareasReducer,
});

export const store = createStore(
    rootReducer,
    window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);
