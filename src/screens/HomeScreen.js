import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

export default function HomeScreen({ navigation, cart, setCart }) {
  const addToCart = (product) => {
    setCart((prevCart) => [
      ...prevCart,
      { ...product, cartId: Date.now().toString() }
    ]);
    Alert.alert("Éxito", "Producto agregado al carrito");
  };

  return (
    <ScrollView style={styles.container}>
      {/* Logo */}
      <Image
        source={require("../../assets/img/logo.png")}
        style={styles.logo}
      />

      {/* Banner principal */}
      <Image
        source={require("../../assets/img/banner1.png")}
        style={styles.banner}
      />

      {/* Título de sección */}
      <Text style={styles.sectionTitle}>Productos destacados</Text>

      {/* Productos destacados */}
      <View style={styles.productsPreview}>
        <TouchableOpacity
          style={styles.productCard}
          onPress={() =>
            addToCart({
              id: 1,
              name: "DON'T TRIP - MAC MILLER",
              image:
                "https://cobrastudio.mx/cdn/shop/products/HT010.jpg?v=1646422433",
              price: 500,
            })
          }
        >
          <Image
            source={{
              uri: "https://cobrastudio.mx/cdn/shop/products/HT010.jpg?v=1646422433",
            }}
            style={styles.productImage}
          />
          <Text style={styles.productText}>DON'T TRIP</Text>
          <Text style={styles.productText}>Mac Miller</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.productCard}
          onPress={() =>
            addToCart({
              id: 2,
              name: "NIKE DUNK HIGH - WU TANG CLAN",
              image:
                "https://sneakerask.nl/cdn/shop/files/NikeDunkHighWu-Tang_2024.png?v=1727966225&width=2048",
              price: 300,
            })
          }
        >
          <Image
            source={{
              uri: "https://sneakerask.nl/cdn/shop/files/NikeDunkHighWu-Tang_2024.png?v=1727966225&width=2048",
            }}
            style={styles.productImage}
          />
          <Text style={styles.productText}>Wu Tang Clan</Text>
          <Text style={styles.productText}>Nike Dunk High</Text>
        </TouchableOpacity>
      </View>

      {/* Segundo banner */}
      <Image
        source={require("../../assets/img/banner2.png")}
        style={styles.banner2}
      />

      {/* Botón de navegación */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("ProductList")}
      >
        <Text style={styles.buttonText}>Ver catálogo</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  logo: {
    width: 200,
    height: 200,
    alignSelf: "center",
    marginTop: 20,
    resizeMode: "contain",
  },
  banner: {
    width: "90%",
    height: 250,
    alignSelf: "center",
    borderRadius: 12,
    marginTop: 20,
  },
  banner2: {
    width: "90%",
    height: 150,
    alignSelf: "center",
    borderRadius: 12,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: 30,
    color: "#000",
    fontFamily: "serif",
    letterSpacing: 1,
    textAlign: "center",
  },
  productsPreview: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },
  productCard: {
    width: 120,
    height: 170,
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    padding: 10,
  },
  productImage: {
    width: 80,
    height: 80,
    resizeMode: "contain",
    marginBottom: 10,
  },
  productText: {
    textAlign: "center",
    fontSize: 14,
    fontWeight: "600",
    color: "#000",
    fontFamily: "serif",
    letterSpacing: 0.5,
  },
  button: {
    backgroundColor: "#000",
    margin: 20,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    fontFamily: "serif",
    letterSpacing: 0.5,
    textAlign: "center",
  },
});