import "./Filter.scss"

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks.ts";
import { type RootState } from "../../store/store.ts";
import fetchCategories from "../../store/thunk/categoriesThunk.ts";

import { type ICategory } from "../../store/slice/categoriesSlice.ts";
import { setChoosen } from "../../store/slice/categoriesSlice.ts";
import { setSearchState } from "../../store/slice/searchSlice.ts";

const Filter: React.FC = () => {

    const dispatch = useAppDispatch();

    const categories = useAppSelector((state: RootState) => state.categories.data) as ICategory[];

    const selectedCategoryRedux = useAppSelector((state: RootState) => state.categories.choosen)
    const [selectedCategory, setSelectedCategory] = useState<string>("")


    const search = useAppSelector((state: RootState) => state.search.search)

    useEffect(() => {
        if (search !== "") {
            setSelectedCategory("")
        }
    }, [search])


    useEffect(() => {
        dispatch(setChoosen(selectedCategory))
    }, [dispatch, selectedCategory])


    useEffect(() => {
        dispatch(fetchCategories())
    }, [dispatch])

    return (
        <aside className="filter__wrapper ">
            <div className="filter">
                <span className="filter__title">Фильтр</span>

                <p>По категории:</p>

                <select
                    value={selectedCategory}
                    onChange={(e) => {
                        dispatch(setSearchState(""))
                        setSelectedCategory(e.target.value)
                    }}
                >
                    <option value="">All the categories</option>
                    {
                        categories?.length > 0 ?
                            categories.map((category: ICategory) => {
                                return (
                                    <option 
                                        key={category.slug} 
                                        value={category.slug}
                                    >{category.name}</option>
                                )
                            })
                            :
                            <option value="">Loading...</option>
                    }
                </select>
            </div>
        </aside>
    )
}

export default Filter