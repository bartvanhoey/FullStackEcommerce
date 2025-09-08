import { Stack, useLocalSearchParams } from "expo-router";
import React from "react";
import products from "../../assets/products.json";
import { Card } from "@/components/ui/card";
import { Button, ButtonText } from "@/components/ui/button";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { VStack } from "@/components/ui/vstack";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";

export default function ProductDetailsPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  console.log(id);

  const product = products.find((p) => p.id === Number(id));
  if (!product) {
    return <Text>Product not found</Text>;
  }

  return (
    <Box className="flex-1 p-4 items-center">
      <Stack.Screen name="product/[id]" options={{ title: product.name }} />

      <Card className="p-5 rounded-lg mx-auto max-w-[960px] w-full">
        <Image
          source={{ uri: product.image }}
          className="mb-6 h-[240px] w-full rounded-md aspect-[4/3]"
          alt={`${product.image} image`}
          resizeMode="contain"
        />
        <Text className="mb-2 text-sm font-normal text-typography-700">
          {product.name}
        </Text>
        <VStack className="mb-6">
          <Heading size="md" className="mb-4">
            ${product.price}
          </Heading>
          <Text size="sm">{product.description}</Text>
        </VStack>
        <Box className="flex-col sm:flex-row">
          <Button className="px-4 py-2 mb-3 mr-0 sm:mr-3 sm:mb-0 sm:flex-1">
            <ButtonText size="sm">Add to cart</ButtonText>
          </Button>
          <Button
            variant="outline"
            className="px-4 py-2 border-outline-300 sm:flex-1">
            <ButtonText size="sm" className="text-typography-600">
              Wishlist
            </ButtonText>
          </Button>
        </Box>
      </Card>
    </Box>
  );
}
