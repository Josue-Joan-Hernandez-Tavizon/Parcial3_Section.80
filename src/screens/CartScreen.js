import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image, Alert } from "react-native";

export default function CartScreen({ navigation, cart = [], setCart }) {
  const total = cart.reduce((sum, item) => sum + (Number(item.price) || 0), 0);

  const clearCart = () => {
    if (!setCart) {
      Alert.alert("Error", "No se puede vaciar el carrito");
      return;
    }
    setCart([]);
    Alert.alert("Éxito", "Carrito vaciado");
  };

  const removeFromCart = (index) => {
    if (!setCart) {
      Alert.alert("Error", "No se puede eliminar el producto");
      return;
    }
    setCart(cart.filter((_, i) => i !== index));
    Alert.alert("Producto eliminado", "Se eliminó del carrito");
  };

  const renderCartItem = ({ item, index }) => (
    <View style={styles.card}>
      {item.image ? (
        <Image source={{ uri: item.image }} style={styles.image} />
      ) : (
        <Text style={styles.noImage}>Sin imagen</Text>
      )}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.price}>${item.price} MXN</Text>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => removeFromCart(index)}
        >
          <Text style={styles.deleteButtonText}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderCartItem}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Tu carrito está vacío</Text>
        }
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {cart.length > 0 && (
        <>
          <Text style={styles.total}>Total: ${total} MXN</Text>

          <TouchableOpacity style={styles.clearButton} onPress={clearCart}>
            <Text style={styles.clearButtonText}>Vaciar carrito</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buyButton}
            onPress={() => navigation.navigate("Checkout")}
          >
            <Text style={styles.buyButtonText}>Comprar</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  listContainer: {
    paddingBottom: 20,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
    marginBottom: 12,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    alignItems: "center",
    padding: 10,
  },
  image: {
    width: 90,
    height: 90,
    resizeMode: "contain",
    backgroundColor: "#fff",
    marginRight: 10,
  },
  noImage: {
    width: 90,
    height: 90,
    textAlign: "center",
    textAlignVertical: "center",
    color: "#777",
    backgroundColor: "#fff",
    fontFamily: "serif",
  },
  info: {
    flex: 1,
    justifyContent: "center",
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000",
    marginBottom: 6,
    fontFamily: "serif",
  },
  price: {
    fontSize: 16,
    color: "#e67e22",
    fontWeight: "700",
    marginBottom: 8,
    fontFamily: "serif",
  },
  deleteButton: {
    backgroundColor: "#dc3545",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginTop: 6,
    alignSelf: "flex-start",
  },
  deleteButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    fontFamily: "serif",
  },
  emptyText: {
    fontSize: 16,
    color: "#777",
    marginTop: 40,
    fontFamily: "serif",
    textAlign: "center",
  },
  total: {
    fontSize: 24,
    fontWeight: "700",
    marginTop: 16,
    marginBottom: 16,
    color: "#000",
    fontFamily: "serif",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingTop: 16,
    textAlign: "right",
  },
  clearButton: {
    backgroundColor: "#dc3545",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  clearButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    fontFamily: "serif",
  },
  buyButton: {
    backgroundColor: "#e67e22",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  buyButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    fontFamily: "serif",
  },
});