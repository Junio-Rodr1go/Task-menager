import Join from '../components/Join.jsx'
import NavBar from '../components/NavBar.jsx'
import Footer from '../components/Footer.jsx'

function Login() {
    return (
        <>
            <NavBar account={false} />
            <Join />   
            <Footer />
        </>
    )
}

export default Login;