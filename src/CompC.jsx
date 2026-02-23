import { useContext } from "react";
import { Bcode, Cname } from "./Parent";
function CompC() {
    var bcode=useContext(Bcode);
    var Cname=useContext(Cname);

    return(
        <>
        {/* <Bcode.Consumer>
            {
                (bcode)=>{
                    return(
                        <Cname.Consumer>
                        {
                            (Cname)=>{
                                return(<>
                                    <h3>hello{Cname}{bcode}</h3>
                                </>)
                            }
                        }
                        </Cname.Consumer>
                    )
                }
            }
        </Bcode.Consumer>
 */}

        </>
    )
    
}
export default CompC;