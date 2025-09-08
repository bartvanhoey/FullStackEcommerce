import React from "react";
import { View, FlatList, ScrollView } from "react-native";
import products from "../assets/products.json";
import { ProductListItem } from "../components/ProductListItem";

export default function HomScreen() {
  return (
    <ScrollView>
      <FlatList
        numColumns={2}
        data={products}
        contentContainerClassName="gap-2"
        columnWrapperClassName="gap-2"
        renderItem={
          ({ item }) => <ProductListItem product={item} />
        }
      />
    </ScrollView>
  );
}
