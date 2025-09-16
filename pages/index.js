//import Navbar from "../components/Navbar";
//import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import products from "../data/products"

export default function Home(){
    return(
        <div className="min-h-screen flex flex-col">
            <main className="flex-grow container mx-auto p-6">
                <h1 className="text-3xl font-bold mb-6">Featured Cameras</h1>
                <div className="grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product}/>
                    ))}
                </div>
            </main>
            

        </div>
    );
}