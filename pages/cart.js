import { useCart } from "../components/CartContext";

export default function CartPage() {
    const {cart, removeFromCart, clearCart, addToCart} = useCart ();
    const totalToPay = cart.reduce(
        (acc, product) => acc + product.quantity * product.price,
        0
    )
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6"> Ton Pagnier</h1>

            {cart.length === 0 ? (
                <p> Panier Vide</p>
            ): (
                <div className="space-y-4">
                    {cart.map((item, quantity) => (
                        <div key={item.id} className="flex justify-between items-center border p-4 rounded-lg">
                            <div>
                                <h2 className="text-lg font-semibold">{item.name}</h2>
                                {item.discount > 0 ? (
                                    <p className="text-gray-600">XFA-{(item.price * (1- item.discount / 100)) * (item.quantity)}</p>
                                ): (
                                    <p className="text-gray-600">XFA-{item.price * (item.quantity)}</p>
                                )}

                                <div className="flex items-center space-x-2">
                                    <button onClick={() => addToCart(item, -1)} className="bg-gray-300 px-2 py-1 rounded hover:bg-gray-400">
                                        -
                                    </button>
                                    <span className="font-semibold">{item.quantity}</span>
                                    <button onClick={() => addToCart(item, 1)} className="bg-gray-300 px-2 py-1 rounded hover:bg-gray-400">
                                        +
                                    </button>
                                </div>
                                
                            </div>
                            <button onClick={() => removeFromCart(item.id)} 
                            className="bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600">
                                Retirer
                            </button>
                    </div>
                    ))}
                    <div className="mt-6 text-right">
                        <h2 className="text-2xl font-bold text-gray-800">Net a Payer: <span className="text-green-600">{totalToPay} - XFA </span> </h2>
                    </div>
                    
                    <button onClick={clearCart}
                    className="mt-6 bg-gray-700 text-white py-2 px-4 rounded hover:bg-gray-800">
                        Nettoyer le Panier
                    </button>
                </div>
            )}
        </div>
    );
}