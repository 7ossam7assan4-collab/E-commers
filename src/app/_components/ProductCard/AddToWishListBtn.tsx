"use client";

import { addItemToWishList } from "@/app/wishList/wishList.servise";
import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import { toast } from "sonner";

export default function AddToWishListBtn({productId}:{productId:string}) {
    const [isAddedToWishList, setIsAddedToWishList] = useState(false);
  


async function setAddedToWishList(){
// When Click on the heart and the response is true color the heart read 
const res =await  addItemToWishList(productId)
if(res.status === "success"){
console.log("Added ya ma3alemmmm")
setIsAddedToWishList(true)
toast.success("Added to wish List successfully", { position: "top-center" });

}else {
      toast.error("Error happened while adding to the wish List", { position: "top-center" });
    }


}




  return (
    <div>
      {isAddedToWishList ? (
        <Button  onClick={setAddedToWishList} variant={"outline"} className="cursor-pointer mb-1 ">
          <i className="fa-solid fa-heart" style={{ color: "#dd3d08" }}></i>
        </Button>
      ) : (
        <Button   onClick={setAddedToWishList}   variant={"outline"} className="cursor-pointer mb-1 ">
          <i className="fa-solid fa-heart"></i>{" "}
        </Button>
      )}
    </div>
  );
}
