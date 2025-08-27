import "./ProductPage.scss";

import { useSearchParams } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import axios from "axios";

import Swiper from "swiper";

import {Navigation, Pagination} from "swiper/modules"
import "swiper/css"
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { type IProduct } from "../../store/slice/productsSlice.ts";


const ProductPage:React.FC = () => {
    const [searchParams] = useSearchParams();

    const id = searchParams.get("id");

    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [product, setProduct] = useState<IProduct | null>(null)

    const cart = localStorage.getItem("cart")

    const addToCart = (productId: number) => {
        const saved = localStorage.getItem("cart")
        if (saved) {
            const parsed = saved.split(",")
            parsed.push(productId.toString())
            localStorage.setItem("cart", parsed.join(","))
        }

        else {
            const info = productId.toString() + ","
            localStorage.setItem("cart", info)
        }
    }

    useEffect(() => {
        const getProduct = async () => {
            try {
                if (Number(id)) {
                    setError(null)
                    setIsLoading(true)
                    const response = await axios.get(`https://dummyjson.com/products/${id}`) 
                    setProduct(response.data)
                    setIsLoading(false)
                }

                else {
                    setIsLoading(false)
                    throw new Error("Invalid ID");
                }
            }

            catch (error) {
                if (error instanceof Error) {
                    setError(error.message);
                    setIsLoading(false)
                }

                else {
                    setError(String(error));
                    setIsLoading(false)
                }
            }            
        }

        getProduct()
    }, [id])

    const productParameters: (keyof IProduct)[] = [
        "brand", "sku", "weight", "warrantyInformation", "shippingInformation", "availabilityStatus"
    ]

    const swiperRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!swiperRef.current) return;
        const swiper = new Swiper(swiperRef.current, {
            modules: [Navigation, Pagination],
            direction: "horizontal",
            loop: true,
            navigation : {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            slidesPerView: 1,
            spaceBetween: 10,
            centeredSlides: true,
            injectStyles: [
                `
                .swiper-wrapper {
                  background-color: red;
                }
                `,
              ],
        })

        return () => swiper.destroy();
        
    }, [product])

    const [, setTick] = useState(0);

    const forceUpdate = () => {
      setTick(tick => tick + 1);
    };


    return (
        <>
            <div className="product-page container">
                <div className="product-page__wrapper">
                    { 
                        isLoading ?
                            <h1>Loading...</h1>
                        : error ? <h1>Error: {error}</h1>
                        :
                        <>
                            <div className="swiper" ref={swiperRef}>
                                <div className="swiper-wrapper">
                                    {
                                        product?.images.map((image, index) => {
                                            return (
                                                <div className="swiper-slide" key={index}>
                                                    <img src={image} alt="" />
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                                <div className="swiper-pagination"></div>

                                <div className="swiper-button-prev"></div>
                                <div className="swiper-button-next"></div>

                            </div>               

                            <div className="product-page__info">
                                <div className="product-page__info-title">
                                    <h1>{product?.title}</h1>
                                </div>
                                <div className="product__price">
                                    <span className="current__price">{product?.price && (product?.price - (product?.price * product?.discountPercentage / 100)).toFixed(2)}$</span>
                                    <span className="old__price">{product?.price}$</span>
                                </div>
                                <button disabled={cart?.split(",").includes(product?.id.toString())} onClick={() => {addToCart(product!.id); forceUpdate()}}>{cart?.split(",").includes(product?.id.toString()) ? "Уже в корзине" : "Добавить в корзину"}</button>
                                <p className="product__description">
                                    {product?.description}
                                </p>

                                <div className= "characteristics">
                                    <h2>Parameters</h2>
                                    {
                                        productParameters.map((parameter, index) => {
                                            return (
                                                <div className="characteristics__item" key={index}>
                                                    <span className="characteristic">{parameter}</span>
                                                    <span className="value">
                                                        {`${product?.[parameter] ? product?.[parameter] : "No information"}`}
                                                    </span>
                                                </div>                                                
                                            )
                                        })
                                    }

                                        <div className="characteristics__item">
                                            <span className="characteristic">dimensions</span>
                                            <span className="value">
                                                {
                                                    product?.dimensions ?
                                                        Object.values(product?.dimensions).map((dimension, index) => {
                                                            return index == 0 ? `${dimension}` : ` x ${dimension}`
                                                        })
                                                        :
                                                        "No information"
                                                }
                                            </span>
                                         </div>   


                                </div>

                            </div>

                        </>
                    }
                </div>
            </div>
        </>
    )
}

export default ProductPage;