import { View, Text, Image, StyleSheet, TouchableOpacity, Alert } from "react-native";

export default function ProductCard({ name, price, image, description, navigation, cart = [], setCart }) {
  const addToCart = () => {
    if (!setCart) {
      Alert.alert("Error", "No se puede agregar al carrito");
      return;
    }
    const newProduct = { name, price, image };
    setCart([...cart, newProduct]);
    Alert.alert("Éxito", "Producto agregado al carrito");
  };

  return (
    <View style={styles.card}>
      {image ? (
        <Image source={{ uri: image }} style={styles.image} />
      ) : (
        <Text style={styles.noImage}>Imagen no disponible</Text>
      )}
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>${price} MXN</Text>

      {navigation && (
        <TouchableOpacity
          style={styles.detailButton}
          onPress={() =>
            navigation.navigate("ProductDetail", { name, price, image, description })
          }
        >
          <Text style={styles.detailButtonText}>Ver detalles</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity style={styles.cartButton} onPress={addToCart}>
        <Text style={styles.cartButtonText}>Agregar al carrito</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1a1a1a",
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 4 },
  },
  image: {
    width: "100%",
    height: 170,
    resizeMode: "contain",
    marginBottom: 14,
  },
  noImage: {
    fontSize: 14,
    color: "#aaa",
    textAlign: "center",
    marginBottom: 14,
    fontFamily: "monospace",
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 8,
    textAlign: "center",
    fontFamily: "serif",
    letterSpacing: 1,
  },
  price: {
    fontSize: 16,
    color: "#e67e22",
    marginBottom: 14,
    textAlign: "center",
    fontWeight: "600",
    fontFamily: "sans-serif-medium",
  },
  detailButton: {
    backgroundColor: "#333",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#fff",
  },
  detailButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
    fontFamily: "sans-serif-condensed",
  },
  cartButton: {
    backgroundColor: "#e67e22",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  cartButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    fontFamily: "sans-serif-black",
    letterSpacing: 0.5,
  },
});