import { BankAcount } from "../BankAcount"
import { Button } from "../Button"
import styles from "./myacount.module.css"
import logo from "../Icons/account_balance_wallet.svg"


export const MyAcount = ()=>{
    
    const typesBank = [ 
{ "bank": "Anybank", "balance": 1200 }, 
{ "bank": "Bytebank", "balance": 800 }, 
{ "bank": "Switch Bank", "balance": 1800 } 
]  
    
    return(
        < div className={styles.div}>
        <ul className={styles.myacount}>
            {typesBank.map((acountinfo,index)=>{
                return(
                    <li key={index}>
                        <BankAcount info={acountinfo} />
                    </li>
                )
            })}
        </ul>
        <div className={styles.btn}>
            <Button>
                <img src={logo} alt="" />
                Adicionar transação
            </Button>
        </div>
        </div>
    )
}