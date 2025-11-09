import { type TListingProps } from "../types/ListingProp.type";
import { type TDataObject } from "../types/DataObject.type";
import React from "react";
import Item from "./Item";

const Listing = (props: TListingProps<TDataObject>): React.JSX.Element => {

  const items: Array<TDataObject> | [] = props.items

  return (
    <div className="item-list">{
      items.map((item: TDataObject): React.JSX.Element => (
        <Item key={item.listing_id} item={item} />
      ))
    }</div>
  )
}

export default Listing