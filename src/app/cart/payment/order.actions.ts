'use server'

import { getMyUserToken } from "@/utils/utils"
import { revalidatePath } from "next/cache"

export type shippingAdressType={ 
        details: string,
        phone: string,
        city: string
        }    


  export async function createCashOrder(cartId:string , shippingAdress:shippingAdressType){
    const token=await getMyUserToken()
    const res= await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,{
    headers:{
      token:token as string,
      "Content-Type":"application/json"
    }
    ,method:'post',
    body:JSON.stringify({shippingAdress})
   }) 
   const final = await res.json();
   if(final.status == 'success'){
    revalidatePath('/cart')
    return true
   }else{
    return false
   }


}


export async function createCheckOutSession(cartId:string , shippingAdress:shippingAdressType){
 
  const token=await getMyUserToken();
   const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,{

    method:'post',
    body: JSON.stringify({shippingAdress})  ,
    headers:{
       "Content-Type":"application/json",
      token:token as string
    }
   })

const finalRes= await res.json();

if(finalRes.status == 'success'){
  return finalRes.session.url

}else{
return false;
}

}
