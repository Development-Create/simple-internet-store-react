import "./Nav.scss"
import beautifyShopLogo from "../../assets/logos/beautifyshop.png"
import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"

import { useAppDispatch } from "../../store/hooks"
import { setSearchState } from "../../store/slice/searchSlice"

const Nav:React.FC = () => {
    const dispatch = useAppDispatch()

    const navigate = useNavigate()

    const [search, setSearch] = useState("")

    useEffect(() => {
        dispatch(setSearchState(search))
    }, [dispatch, search])

    return (
        <>
            <nav className="nav">
                <div className="nav__wrapper container">
                    <Link to="/" > 
                        <img src={beautifyShopLogo} className="logo"/>                    
                    </Link>
                    <div className="search__wrapper">
                        <input type="search" value={search} onChange={(e) => {setSearch(e.target.value)}} placeholder="Search..."/>  
                        <button className="cart__button" onClick={() => {navigate("/cart")}}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l1.313 7h8.17l1.313-7zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2"/>
                            </svg>    
                        </button>             
                    </div>

                </div>
            </nav>

        </>
    )
}

export default Nav;