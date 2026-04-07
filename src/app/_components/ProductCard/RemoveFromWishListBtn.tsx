'use client'

import { WishListContext } from '@/_services/WishListContext'
import { removeItemToWishList } from '@/app/wishList/wishList.servise'
import { Button } from '@/components/ui/button'
import React, { useContext } from 'react'
import { toast } from 'sonner'


export default function RemoveFromWishListBtn({productId}:{productId:string}) {
   const {updateIsAddedToWishList}=useContext(WishListContext)
  
  async function handleRemoveFromWishList(){
    
   const isRemoved = await removeItemToWishList(productId)
   if(isRemoved){
        toast.success('removed successfully',{position:'top-center'})
updateIsAddedToWishList(false)

   } else{
        toast.error('error happened while removing to the wish List',{position:'top-center'})

   }

    console.log("removed Ya 3mmm")
  }
    return (
    <div onClick={handleRemoveFromWishList}>
      <Button><i className="fa-solid fa-trash"></i></Button>
    </div>
  )
}
