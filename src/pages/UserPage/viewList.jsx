import { useLocation, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const ViewList =({})=>{

   let params =  useParams();
   let {id} =  useParams();
//    let location = useLocation()
    const [itemData,setItemData] = useState({})
   useEffect(() => {
    if(id){
        getProducts(id)
    }
}, [])

const getProducts = async (idurl) => {
    try {

        let res = await axios.get(`http://localhost:5000/products?id=${idurl}`)
        console.log("res--->", res)
        setItemData(res.data[0])

    } catch (e) {
        console.log("e--->", e)
    }

}
//    console.log("params value---->",params.id,id,location?.state)

    return(
        <>
        <div>
        <p>product Id: {itemData?.id}</p>
         <p>Mobile Name: {itemData?.name}</p>
         <p>Model name: {itemData?.mobileModel}</p>
         <img src={itemData?.img}  height={100} width={100} />
        </div>
        </>
    )
}


export default ViewList