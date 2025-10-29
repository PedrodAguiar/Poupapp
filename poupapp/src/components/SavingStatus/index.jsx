import styles from './savingsstatus.module.css'
import icone_economizar from '../Icons/Ícone economizar.svg'
import { ProgressBaar } from '../ProgressBar'

export const SavingStatus = ({percent})=>{
    return(
        <div className={styles.container}>
            <p>
                <img src={icone_economizar} alt="" />
                economizar
            </p>
            <ProgressBaar percent={percent}/>
        </div>
    )
}