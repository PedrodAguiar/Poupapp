import styles from './searchinput.module.css'
import search from '../Icons/search.svg'

export const SearchInput = (props)=>{
    return(
        <div className={styles.container}>
            <img src={search} alt="" />
            <input className={styles.input} {...props}/>
        </div>
    )
}