import { useState } from 'react'
import styles from './Forms.module.css'
import Join from './Join.jsx'
import { Link } from 'react-router-dom'

function Forms() {

    const API = 'https://overtaskbackend.onrender.com/users'

    const [Username, setUsername] = useState('')
    const [Password, setPassword] = useState('')
    const [Exist, setExist] = useState(false)
    const [caracterErr, setCaracterErr] = useState(false)
    const [wrongPass, setWrongPass] = useState(false)


    // Fazer a validação de caracteres especiais
    const regex = /^[a-zA-Z0-9À-ÿ]+$/

    const error = {
        Exist: "Este usuário não existe!",
        Invalid: "Apenas letras e números. Sem espaços.",
        WrongPass: "Senha incorreta",
    }

    const User = {
        username: Username,
        password: Password
    }

    function handleSubmit(e) {
        e.preventDefault()

        fetch(API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(User)
        })
            .then(res => res.json())
            .then(data => {
                if (Username.length > 15 || !regex.test(Username)) {
                    setCaracterErr(true)
                    setTimeout(() => setCaracterErr(false), 2000)
                } else {
                    if (!data.error) {
                        window.location.href = `https://overtaskbackend.onrender.com/Dashboard/${data}`
                    }
                    else {
                        if (data.message == "Senha incorreta!") {
                            setWrongPass(true)
                            setTimeout(() => setWrongPass(false), 2000)
                            return
                        }
                        setExist(true)
                        setTimeout(() => setExist(false), 2000)
                        console.log(data.message)
                    }
                }
            })
            .catch(err => console.log('Erro ao se conectar com a API:', err))
    }

    return (
        <>
            <div className={styles.pageWrapper}>
                <form onSubmit={(e) => handleSubmit(e)} className={styles.FlexContainer}>
                    <h1 className={styles.title}>Entrar</h1>
                    <Link className={styles.Link} to="/join">Não possui uma conta? Cadastre-se</Link>
                    {Exist && <span className={styles.alert}>{error.Exist}</span>}
                    {caracterErr && <span className={styles.alert}>{error.Invalid}</span>}
                    {wrongPass && <span className={styles.alert}>{error.WrongPass}</span>}
                    <input onChange={(e) => setUsername(e.target.value)} type="text" placeholder="Digite seu usuário" />
                    <input onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Digite sua senha" />
                    <button className={styles.submit} type="submit">Concluído</button>
                </form>
            </div>
        </>
    )
}

export default Forms;