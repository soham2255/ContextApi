import { createContext } from "react";
import CompC from "./CompC";
 var Bcode =createContext();
function Parent() {
    
    var b="PS217"
    
    return(
        <>
        <h3>hello {b}</h3>
        <h1>This is from component Parent</h1>
        <Bcode.Provider value={'PS217'}>
        <Cname.Provider value={'java'}>
        <CompC/>
        </Cname.Provider>
        

        </Bcode.Provider>

        </>
    )
    
}
export {Bcode,Cname};
export default parent;
