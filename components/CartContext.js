import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({children}){
    const [cart, setCart] = useState([]);

    const addToCart = (product, amount =1) => {
        setCart((prevCart) => {

            const existingElement = prevCart.find((item) => item.id === product.id);

            if (existingElement) {
                return prevCart.map((item) => item.id === product.id ?
            {...item, quantity: Math.max(1, item.quantity + amount) } : item);
            }
            else {
                return [...prevCart, {...product, quantity: amount}];
            }
        } );
    };
    const removeFromCart = (id) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !==id));
    };
    const clearCart = () => setCart([]);

    return (
        <CartContext.Provider value={{cart, addToCart, removeFromCart, clearCart}}>
            {children}
        </CartContext.Provider>
    );
}
export function useCart(){
    return useContext(CartContext);
}
