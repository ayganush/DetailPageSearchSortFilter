import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { GetProducts } from "../../redux/features/productSlice";
import { Addbasket } from "../../redux/features/basketSlice"; 
import "./DetailPage.css";

const DetailPage = () => {
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.products);
  const { id } = useParams();

  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    dispatch(GetProducts());
  }, [dispatch]);

  const findProduct = products.find((product) => product.id == id);

  if (!findProduct) return <p>Loading...</p>; 

  return (
    <div className="container">
      <div className="row">
        <div className="product-container">
          <div className="product-image">
            <img className="img" src={findProduct.image} alt={findProduct.title} />
          </div>

          <div className="product-details">
            <h4 className="product-title">{findProduct.title}</h4>
            <p className="product-category">Category: {findProduct.category}</p>
            <p className="product-price">${findProduct.price}</p>
            <p className="product-description">{findProduct.description}</p>

            <div className="product-rating">
              <span>⭐ {findProduct?.rating?.rate}</span>
              <span>({findProduct?.rating?.count} reviews)</span>
            </div>

            <div className="quantity-selector">
              <button
                className="btn-minus"
                onClick={() => setQuantity((prev) => Math.max(prev - 1, 1))}
              >
                -
              </button>
              <input
                type="number"
                value={quantity}
                min="1"
                onChange={(e) => setQuantity(Number(e.target.value))}
              />
              <button className="btn-plus" onClick={() => setQuantity((prev) => prev + 1)}>
                +
              </button>
            </div>

            <button
              className="btn btn-danger add-to-cart-btn"
              onClick={() => dispatch(Addbasket({ ...findProduct, count: quantity }))}
            >
              Add Basket
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
