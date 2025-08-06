import axios from "axios";

//Função que será usada pelo Tanstack Query
export const fetchPosts = async () =>{
    const response = await axios.get("https://6890baf7944bf437b5971d39.mockapi.io/users");
    return response.data;//Retorna os dados
}

//Função para criar um novo usuario
export const createUser = async(newUser)=>{
    const response = await axios.post("https://6890baf7944bf437b5971d39.mockapi.io/users", newUser)
    return response.data
}