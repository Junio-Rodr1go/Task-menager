import { Link } from 'react-router-dom'
import styles from './NotFound.module.css'

function NotFound() {
    return (
        <div className={styles.wrapper}>
            <div className={styles.card}>
                <h1 className={styles.code}>404</h1>
                <p className={styles.message}>Página não encontrada</p>
                <Link className={styles.link} to="/">Voltar ao início</Link>
            </div>
        </div>
    )
}

export default NotFound
