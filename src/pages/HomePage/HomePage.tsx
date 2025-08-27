import "./HomePage.scss"

import Filter from "../../widgets/Filter/Filter.tsx"
import Cards from "../../widgets/Cards/Cards.tsx"

const HomePage:React.FC = () => {
    return (
        <>
            <div className="home-page container">
                <Filter />
                <Cards />
            </div>
        </>
    )
}

export default HomePage;