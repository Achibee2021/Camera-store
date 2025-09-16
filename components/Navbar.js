import Link from "next/link";
import { useCart } from "./CartContext";
//<h1 className="text-2xl font-bold"> Camera Store</h1>
function Navbar() {
    const {cart} = useCart();
    return (
        <nav className="bg-gray-900 text-white p-4 flex justify-between items-center">
            <Link href="/" className="hover:text-blue-400"><h1 className="text-2xl font-bold"> Solar Experto</h1></Link>
            <div className="space-x-4">
                <Link href="/" className="hover:text-blue-400">Acceuil</Link>
                <Link href="/products" className="hover:text-blue-400">Produits</Link>
                <Link href="/about" className="hover:text-blue-400">A Propos</Link>
                <Link href="/contact" className="hover:text-blue-400">Contact</Link>

                <Link href="/cart" className="relative hover:text-blue-400">
                    Panier
                    {cart.lenght > 0 && (
                        <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5">
                            {cart.lenght}
                        </span>
                    )}
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;