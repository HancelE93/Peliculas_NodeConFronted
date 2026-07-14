import { Children, createContext } from "react";

export const appContext = createContext();

const AppProvider=({Children})=>{
    const nombreSistema ="Sistema";
    const mesajeBienvenida = "Bienvenido al sistema";

    return(
        <appContext.Provider
            value= {{nombreSistema, mesajeBienvenida}}
        >
            {Children}
        </appContext.Provider>
    )
}

export function useAuth(){
    return useContext(AppContext)
}