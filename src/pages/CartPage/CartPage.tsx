import "./CartPage.scss"
import { useState, useEffect } from "react";
import axios from "axios"

const CartPage = () => {

    const [cartItems, ] = useState<string[]>(localStorage.getItem("cart")?.split(",") || [])


    const forceUpdate = () => {
      window.location.reload()
    };

    const [productsInCart, setProductsInCart] = useState<{id: string, description: string, price: number, thumbnail: string}[]>([])

    useEffect(() => {
        const getProduct = async () => {
            if(cartItems.length > 0) {
                for(const id of cartItems) {
                    if (id === "0") continue;
                    try { 
                        const response = await axios.get(`https://dummyjson.com/products/${id}`)
                        console.log({id: response.data.id, description: response.data.title, price: response.data.price, thumbnail: response.data.images[0]})
                        setProductsInCart([...productsInCart, {id: response.data.id, description: response.data.title, price: response.data.price, thumbnail: response.data.images[0]}])
                        console.log(productsInCart)
                    }
                    catch(e: Error) {
                        console.error(e.message)
                    }
                }

            }


        }        

        getProduct()
        console.log(productsInCart)
    }, [])

    const deleteFromCart = (id: string) => {
        const newCart = cartItems.filter(item => item !== id)
        localStorage.setItem("cart", newCart.join(","))      
    }

    return (
        <div className="cart__page container">
            <h1>Cart</h1>
            {
                productsInCart.length > 0 ? 
                productsInCart.map((item, index) => {
                    return (
                        <div className="cart__page-item">
                            <div className="cart__page-item-info">
                                <img src={item.thumbnail} alt="" />
                                <div className="cart__page-item-info">
                                    <h2>{item.description}</h2>
                                    <p>{item.price}</p>
                                </div>
                            </div>
                            <div>
                                <button onClick={()=> {deleteFromCart(item.id.toString()); forceUpdate()}}>Удалить</button>
                            </div>
                        </div>
                    )
                })
                :
                <h2>Корзина пуста</h2>
            }
            
        </div>
    )
}

export default CartPage;