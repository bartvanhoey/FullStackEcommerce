import React from "react";
import { View, FlatList, ScrollView, useWindowDimensions } from "react-native";
import products from "../assets/products.json";
import { ProductListItem } from "../components/ProductListItem";

export default function HomScreen() {
  const {width} = useWindowDimensions();
  const numColumns = width > 768 ? 3 : 2;

  return (
    <ScrollView>
      <FlatList
        numColumns={numColumns}
        key={numColumns} // To re-render the list when numColumns changes
        data={products}
        contentContainerClassName="gap-2 max-w-[960px] bg-red-200 mx-auto p-2"
        columnWrapperClassName="gap-2"
        renderItem={
          ({ item }) => <ProductListItem product={item} />
        }
      />
    </ScrollView>
  );
}
