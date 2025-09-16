function Footer() {
    return (
        <footer className="bg-gray-800 text-gray-300 text-center p-4 mt-10">
            <p>&copy;
                {new Date().getFullYear()} Solar Experto. 
                All rights reserved.
            </p>
        </footer>

    );
}
export default Footer;