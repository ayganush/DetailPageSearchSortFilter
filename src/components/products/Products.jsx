import { useDispatch, useSelector } from "react-redux";
import Product from "../product/Product";
import "./Products.css";
import ActionBar from "../action/ActionBar";

const Products = () => {
  const { products } = useSelector((state) => state.products);
  
  return (
    <section id="products">
      <div className="container">
        <ActionBar />
        <h3 className="head-title" style={{ textAlign: "center" }}>
          Products
        </h3>

        <div className="cards">
          {products && products.length > 0 ? (
            products.map((product) => (
              <Product key={product.id} product={product} />
            ))
          ) : (
            <p style={{ textAlign: "center" }}>No products</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Products;
