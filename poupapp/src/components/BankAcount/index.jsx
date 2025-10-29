import logo from "../Icons/account_balance.svg"
import styles from "./bankacount.module.css"

export const BankAcount = ({info})=>{
    const formater = new Intl.NumberFormat("pt-br", {
    style: "currency",
    currency: "BRL",
  });
    return(
        <div className={styles.bankacount}>
            <div className={styles.bankname}>
                <img className={styles.logo} src={logo} alt="" />
                <p>{info.bank}</p>
            </div>
            <div className={styles.saldo}>
                <p>Saldo</p>
                <p>{formater.format(info.balance)}</p>
            </div>
        </div>
    )
}