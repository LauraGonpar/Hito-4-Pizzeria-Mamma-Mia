import Home from "./components/Home";
import Footer from "./components/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import NavbarComponent from "./components/Navbar";
import { RegisterPage } from "./components/RegisterPage";
import "./App.css";
import { LoginPage } from "./components/LoginPage";
import { Cart } from "./components/Cart";
import { Pizza } from "./components/Pizza";

function App() {
  return (
    <div>
      <NavbarComponent />
      {/* <Home /> */}
      {/* <RegisterPage /> */}
      {/* <LoginPage /> */}
      {/* <Cart /> */}
      <Pizza />
      <Footer />
    </div>
  );
}

export default App;
