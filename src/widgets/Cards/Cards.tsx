import "./Cards.scss";

import { useEffect, useState } from "react";

import { type RootState } from "../../store/store.ts";
import fetchProducts from "../../store/thunk/productsThunk.ts";

import { useAppDispatch, useAppSelector } from "../../store/hooks.ts";

import { type IProduct } from "../../store/slice/productsSlice.ts";

import { Link } from "react-router-dom"
import { setChoosen } from "../../store/slice/categoriesSlice.ts"

const Cards: React.FC = () => {
  const dispatch = useAppDispatch();

  const products = useAppSelector(
    (state: RootState) => state.products.products
  ) as IProduct[];
  const productsTotal = useAppSelector(
    (state: RootState) => state.products.total
  );

  const productsPerPage = 16;
  const [pagesTotal, setPagesTotal] = useState(
    Math.ceil(productsTotal / productsPerPage)
  );

  const selectedCategory = useAppSelector(
    (state: RootState) => state.categories.choosen
  );

  const [currentPage, setCurrentPage] = useState(Number(sessionStorage.getItem("currentPage")) || 0);



  useEffect(() => {
    sessionStorage.setItem("currentPage", currentPage.toString())
  }, [currentPage])

  useEffect(() => {
    if (Number(sessionStorage.getItem("currentPage")) > pagesTotal) {
      setCurrentPage(0);
    }

    setPagesTotal(Math.ceil(productsTotal / productsPerPage));
  }, [productsTotal, selectedCategory, pagesTotal]);

  const search = useAppSelector((state: RootState) => state.search.search)


  useEffect(() => {
    if (selectedCategory !== "" && search !== "") {
      dispatch(setChoosen(""))
    }
    dispatch(
      fetchProducts({
        productsTotal: productsPerPage,
        skip: currentPage * productsPerPage,
        search: search,
      })
    );
  }, [dispatch, currentPage, selectedCategory, search]);

  return (
    <section className="cards">
      {products.length > 0 ? (
        products.map((product: IProduct) => {
          return (
            <Link to={`/product/?id=${product.id}`} className="card" key={product.id}>
              <img src={product.images[0]} alt="" />
              <h3>{product.title}</h3>
              <h5>{product.description}</h5>
              <div className="price">
                <span className="current__price">
                  {Math.floor(
                    (product.price -
                      (product.price / 100) * product.discountPercentage) *
                      100
                  ) / 100}
                  $
                </span>
                <span className="old__price">{product.price}$</span>
              </div>
            </Link>
          );
        })
      ) : (
        <span>Loading...</span>
      )}
      <div className="cards__pagination">
        {productsTotal > 1 ? (
          Array.from({ length: pagesTotal }, (_, i) => {
            return (
              <button
                key={i + 1}
                className={i === currentPage ? "active" : ""}
                onClick={() => setCurrentPage(i)}
              >
                {i + 1}
              </button>
            );
          })
        ) : (
          <span>No products</span>
        )}
      </div>
    </section>
  );
};

export default Cards;
