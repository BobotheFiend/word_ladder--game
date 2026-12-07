import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { restoreSession } from "../store/slices/gameSlice";

export function useGameSession() {
    const dispatch = useDispatch();
    const game = useSelector((state) => state.game);

    useEffect(() => {
        dispatch(restoreSession());
    }, [dispatch]);

    return game;
}
