import React from "react";
import { Product } from "../types/product.type";
import { Card } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { Link } from "expo-router";
import { Pressable } from "react-native";

export function ProductListItem({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} asChild>
      <Pressable className="flex-1">
        <Card className="p-5 rounded-lg max-w-[360px] flex-1">
          <Image
            source={{ uri: product.image }}
            className="mb-6 h-[240px] w-full rounded-md aspect-[4/3]"
            alt={`${product.image} image`}
            resizeMode="contain"
          />
          <Text className="mb-2 text-sm font-normal text-typography-700">
            {product.name}
          </Text>
          <Heading size="md" className="mb-4">
            ${product.price}
          </Heading>
        </Card>
      </Pressable>
    </Link>
  );
}
