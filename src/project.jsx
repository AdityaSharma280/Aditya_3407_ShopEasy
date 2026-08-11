import Navbar from "./Navbar";

function Project() {

    return (
        <div>

            <Navbar />

            {/* Hero Section */}
            <section className="hero">

                <div className="hero-text">

                    <h1>Find products you love</h1>

                    <p>
                        Discover our latest products and amazing prices!
                    </p>

                    <button className="shop-btn">
                        Shop Now
                    </button>

                </div>

                <div className="hero-image">
                    <div className="shape shape1"></div>
                    <div className="shape shape2"></div>
                </div>

            </section>


            {/* Products Section */}
            <section className="products">

                <div className="product-card">
                    <p>Electronics</p>
                    <h3>Product 1</h3>
                    <span>$10</span>
                    <br />
                    <button>Buy Now</button>
                </div>


                <div className="product-card">
                    <p>Home</p>
                    <h3>Product 2</h3>
                    <span>$20</span>
                    <br />
                    <button>Buy Now</button>
                </div>


                <div className="product-card">
                    <p>Garden</p>
                    <h3>Product 3</h3>
                    <span>$30</span>
                    <br />
                    <button>Buy Now</button>
                </div>


                <div className="product-card">
                    <p>Sports</p>
                    <h3>Product 4</h3>
                    <span>$40</span>
                    <br />
                    <button>Buy Now</button>
                </div>

            </section>

        </div>
    );
}

export default Project;