import {
  View,
  StyleSheet,
  FlatList,
} from "react-native";
import ProductCard from "../components/ProductCard";

export default function ProductListScreen({ navigation, cart, setCart }) {
  const products = [
    {
      id: "1",
      name: "Chaqueta Adidas - Run DMC",
      price: 7000,
      image: "https://i.ebayimg.com/images/g/n6QAAeSwF79oqjY4/s-l1200.webp",
      description: "Chaqueta deportiva Adidas usada por Run DMC, ícono del hip hop de los 80s.",
    },
    {
      id: "2",
      name: "Sudadera Yeezy - Kanye West",
      price: 12000,
      image: "https://http2.mlstatic.com/D_NQ_NP_932658-MLM85890369015_062025-O.webp",
      description: "Sudadera oversized de la colección Yeezy, popularizada por Kanye West.",
    },
    {
      id: "3",
      name: "Chaqueta de cuero - Tupac Shakur",
      price: 9500,
      image: "https://i.etsystatic.com/64875002/r/il/9cf4d3/7822795216/il_fullxfull.7822795216_b5nx.jpg",
      description: "Chaqueta negra de cuero usada por Tupac, símbolo del rap de los 90s.",
    },
    {
      id: "4",
      name: "Camiseta Supreme - Travis Scott",
      price: 8000,
      image: "https://images.stockx.com/images/Travis-Scott-Cactus-Jack-Flame-T-shirt-Cream.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color&updated_at=1629157353",
      description: "Camiseta Supreme usada por Travis Scott en conciertos y colaboraciones.",
    },
    {
      id: "5",
      name: "Chaqueta bomber - A$AP Rocky",
      price: 11000,
      image: "https://images.puma.com/image/upload/f_webp,q_auto,b_rgb:fafafa,w_706,h_706/global/632480/01/fnd/KSA/fmt/png/",
      description: "Bomber jacket usada por A$AP Rocky, referente de la moda urbana.",
    },
    {
      id: "6",
      name: "Sudadera OVO - Drake",
      price: 10000,
      image: "https://http2.mlstatic.com/D_NQ_NP_997753-MLM75219660881_032024-O-sudadera-hoodie-buho-drake-ovoxo-ovo.webp",
      description: "Sudadera de la marca OVO, creada y usada por Drake.",
    },
    {
      id: "7",
      name: "Gorra Kangol - Eminem",
      price: 13000,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzu7pxdgndiJZCh74K4zyZmGe8jz-itnqyrA&s",
      description: "Gorra Kangol usada por Eminem, parte de su estilo urbano en los 2020s.",
    },
    {
      id: "8",
      name: "Sudadera Billionaire Boys Club - Pharrell Williams",
      price: 9000,
      image: "https://images.stockx.com/images/Billionaire-Boys-Club-Cerebral-Hoodie-Black.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color&updated_at=1654150643",
      description: "Sudadera de la marca BBC creada por Pharrell, ícono del streetwear.",
    },
    {
      id: "9",
      name: "Chaqueta de mezclilla - Post Malone",
      price: 8500,
      image: "https://m.media-amazon.com/images/I/517x-fe7x7L._AC_SY1000_.jpg",
      description: "Chaqueta de jean usada por Post Malone en sus giras.",
    },
    {
      id: "10",
      name: "Sudadera Off-White - Lil Uzi Vert",
      price: 9500,
      image: "https://images.stockx.com/images/Off-White-Weed-Arrows-Over-Hoodie-White.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color&updated_at=1668492900",
      description: "Sudadera de la marca Off-White usada por Lil Uzi Vert.",
    },
  ];

  const addToCart = (product) => {
    setCart((prevCart) => [
      ...prevCart,
      { ...product, cartId: Date.now().toString() }
    ]);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard
            name={item.name}
            price={item.price}
            image={item.image}
            description={item.description}
            navigation={navigation}
            cart={cart}
            setCart={setCart}
            addToCart={() => addToCart(item)}
          />
        )}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  listContainer: {
    paddingBottom: 20,
  },
});