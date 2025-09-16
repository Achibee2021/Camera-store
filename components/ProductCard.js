import { useCart } from "./CartContext";

function ProductCard({product}) {
    
    const {addToCart} = useCart();

    const finalPrice = product.discount ? (product.price * (1 - product.discount / 100)).toFixed(2):
    product.price;

    return (
        <div className="border rounded-lg shadow-md p-4 flex flex-col relative">
            {product.discount > 0 && (
                <span className="absolute top-2 left-2 bg-red-500 text-xs font-bold px-2 py-1 rounded">
                    -{product.discount}%
                </span>
            )}

            <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-md "/>
            <h2 className="text-xl font-semibold mt-4">{product.name}</h2>
            <p className="text-gray-600">{product.description}</p>

            <div className="mt-2">
                {product.discount > 0 ? (
                    <div>
                        <span className="text-red-600 font-bold mr-2">
                            XFA-{finalPrice}
                        </span>
                        <span className="text-gray-500 line-through">
                            XFA-{product.price}
                        </span>
                    </div>
                ): (
                    <p className="text-blue-600 font-bold">XFA-{product.price}</p>
                )}
            </div>
            
            <button 
            onClick={() => addToCart(product)}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                Ajouter Au Panier
            </button>
        </div>

    );
}
export default ProductCard;