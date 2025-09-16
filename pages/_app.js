import "../styles/global.css";
import Layout from "../components/Layout";
import { CartProvider } from "../components/CartContext";

function MyApp({Component, pageProps}) {
    return (
        <CartProvider>
            <Layout>
                <Component {...pageProps} />
            </Layout>
        </CartProvider> 
       
);
}

export default MyApp;