"use client"

type wishItemType={
category:{
  image:string  ,
name: string,
_id:string  
},
price:number
}

import React, { useEffect, useState } from 'react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { getAllWishListProducts } from './wishList.servise'
import RemoveFromWishListBtn from '../_components/ProductCard/RemoveFromWishListBtn'



export default function WishListPage() {
 
const [WishListArray, setWishListArray] = useState(null)



async function handleGetWishListItems(){
 const MyWishListArray  =await getAllWishListProducts()
 setWishListArray(MyWishListArray)
}

// useEffect(function(){handleGetWishListItems()
// },[])

handleGetWishListItems()

console.log("Array of wish list items",WishListArray)

if(!WishListArray){
return
}

    return (
    <div>
<div className='w-full mx-auto'>

<div>
  <h1 className='text-3xl text-blue-600 text-center m-5  '>My wish List </h1>
</div>



</div>

<div className='w-1/2 mx-auto'>
<Table>
  <TableCaption>A list of your Wish lists.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead className="w-1/2">Product</TableHead>
      <TableHead>Price</TableHead>
      
     
    </TableRow>
  </TableHeader>
  <TableBody>
    {/*row {the repeated element}  */}
    
{WishListArray.map((wishItem:wishItemType)=> <TableRow key={wishItem.category._id}>
      <TableCell className="font-medium">
        <div>
<img src={wishItem.category.image} alt={wishItem.category.name} className='w-full max-w-[300px] max-h-64'/>
<h3>{wishItem.category.name}</h3>
        </div>


      </TableCell>
      <TableCell className='text-3xl text-green-500' >{wishItem.price}LE</TableCell>
      <TableCell className="text-right h-[200px]">
<div>
<div className='flex gap-1 items-center'>

   <RemoveFromWishListBtn   productId={wishItem.category._id}/>
</div>

</div>


      </TableCell>
    </TableRow>
    )}

  </TableBody>
</Table>


</div>

  
  
    </div>
  )
}

    
