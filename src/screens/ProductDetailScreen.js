import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";

export default function ProductDetailScreen({ route, navigation, cart, setCart }) {
  const { name, price, image, description } = route.params;

  const addToCart = () => {
    const newProduct = { name, price, image };
    setCart([...cart, newProduct]);
    Alert.alert("Éxito", "Producto agregado al carrito");
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: image }} style={styles.image} />

      <View style={styles.infoContainer}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.price}>${price} MXN</Text>
        <Text style={styles.description}>{description}</Text>

        <TouchableOpacity style={styles.button} onPress={addToCart}>
          <Text style={styles.buttonText}>Agregar al carrito</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  image: {
    width: "100%",
    height: 300,
    resizeMode: "contain",
    backgroundColor: "#fff",
  },
  infoContainer: {
    padding: 20,
    backgroundColor: "#fff",
    marginTop: -20,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    alignItems: "center", // 🔹 centra todo el contenido
  },
  name: {
    fontSize: 24,
    fontWeight: "700",
    color: "#000",
    marginBottom: 10,
    fontFamily: "serif",
    letterSpacing: 1,
    textAlign: "center",
  },
  price: {
    fontSize: 28,
    color: "#e67e22",
    fontWeight: "700",
    marginBottom: 20,
    fontFamily: "serif",
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    color: "#555",
    lineHeight: 24,
    fontFamily: "serif",
    textAlign: "center", // 🔹 centrado
  },
  button: {
    backgroundColor: "#e67e22",
    padding: 16,
    borderRadius: 12,
    marginTop: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    fontFamily: "serif",
    letterSpacing: 0.5,
    textAlign: "center",
  },
});