import Forms from '../components/Forms.jsx'
import NavBar from '../components/NavBar.jsx'
import Footer from '../components/Footer.jsx'

function Login() {
    return (
        <>
            <NavBar account={false} />
            <Forms />   
            <Footer />
        </>
    )
}

export default Login;