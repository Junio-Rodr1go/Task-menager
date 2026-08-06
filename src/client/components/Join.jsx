import { useEffect, useState } from 'react'
import styles from './Join.module.css'
import { Link, Routes, Route } from 'react-router-dom'

function Join() {

    const API = 'https://overtaskbackend.onrender.com/register'

    const [Username, setUsername] = useState('')
    const [Password, setPassword] = useState('')
    const [Exist, setExist] = useState(false)
    const [caracterErr, setCaracterErr] = useState(false)
    const [small, setSmall] = useState(false)
    const [ok, setOk] = useState(false)


    // Fazer a validação de caracteres especiais
    const regex = /^[a-zA-Z0-9À-ÿ]+$/

    const error = {
        Exist: "Este usuário já existe!",
        Invalid: "Não pode conter caracteres especiais ou 15 caracteres.",
        SmallPass: "Senha de no mínimo 6 caracteres"
    }

    const User = {
        username: Username,
        password: Password
    }

    function handleSubmit(e) {
        e.preventDefault()

        if (Username.length > 15 || !regex.test(Username)) {
            setCaracterErr(true)
            setTimeout(() => setCaracterErr(false), 2000)
        }
        else if (Password.length < 6) {
            setSmall(true)
            setTimeout(() => setSmall(false), 2000)
        }

        if (Password.length < 6 || Username.length > 15 || !regex.test(Username) ) {
            setOk(false)
        } else setOk(true) 

        if (ok) {
            fetch(API, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(User)
            })
                .then(res => res.json())
                .then(data => {
                    if (!data.error) {
                        window.location.href = `https://overtaskbackend.onrender.com/Dashboard/${data}`
                    } else console.log(data.message)
                })
                .catch(err => console.log('Erro ao se conectar com a API:', err))
        }
    }

    return (
        <>
            <div className={styles.pageWrapper}>
                <form onSubmit={(e) => handleSubmit(e)} className={styles.FlexContainer} action="" method="post">
                    <h1 className={styles.title}>Criar conta</h1>
                    <Link className={styles.Link} to="/">Possui uma conta? Entre!</Link>

                    {Exist && <p className={styles.alert}>{error.Exist}</p>}
                    {caracterErr && <p className={styles.alert}>{error.Invalid}</p>}
                    {small && <p className={styles.alert}>{error.SmallPass}</p>}

                    <input onChange={(e) => setUsername(e.target.value)} type="text" placeholder="Digite um usuário" />
                    <input onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Digite uma senha" />
                    <button className={styles.submit} type="submit">Concluído</button>
                </form>

            </div>
        </>
    )
}

export default Join;