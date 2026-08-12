import { useQuery } from "@apollo/client/react";
import auth from "../services/queries/auth";

export function useQueryCall<T>(){

    const {data, error, loading} = useQuery(auth)

    if(error?.message)
    
}