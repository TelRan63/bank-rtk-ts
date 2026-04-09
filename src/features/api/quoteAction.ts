import type {AppDispatch} from "../../app/store.ts";
import {fulfilled, pending, rejected} from "../quote/quoteSlice.ts";

export const fetchQuote = () => {
    return (dispatch: AppDispatch) => {
        dispatch(pending())
        fetch('https://api.gameofthronesquotes.xyz/v1/random')
            .then(response => response.json())
            .then(data => dispatch(fulfilled(data.sentence)))
            .catch(error => {
                console.log(error)
                dispatch(rejected())
            })
    }
}