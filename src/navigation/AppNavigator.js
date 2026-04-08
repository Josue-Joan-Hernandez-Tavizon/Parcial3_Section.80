import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import ProductListScreen from "../screens/ProductListScreen";
import ProductDetailScreen from "../screens/ProductDetailScreen";
import CartScreen from "../screens/CartScreen";
import ProfileScreen from "../screens/ProfileScreen";
import CheckoutScreen from "../screens/CheckoutScreen"; // 🔹 nuevo import

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// 🔹 Stack para Home y productos
function HomeStack({ cart, setCart }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#fff" },
        headerTitleStyle: {
          fontFamily: "serif",
          fontWeight: "700",
          fontSize: 20,
          color: "#000",
          letterSpacing: 1,
        },
        headerTintColor: "#000",
      }}
    >
      <Stack.Screen
        name="HomeScreen"
        options={{ title: "Inicio" }}
      >
        {(props) => <HomeScreen {...props} cart={cart} setCart={setCart} />}
      </Stack.Screen>
      <Stack.Screen
        name="ProductList"
        options={{ title: "Catálogo" }}
      >
        {(props) => (
          <ProductListScreen {...props} cart={cart} setCart={setCart} />
        )}
      </Stack.Screen>
      <Stack.Screen
        name="ProductDetail"
        options={{ title: "Detalle del producto" }}
      >
        {(props) => (
          <ProductDetailScreen {...props} cart={cart} setCart={setCart} />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

// 🔹 Stack para Carrito con Checkout
function CartStack({ cart, setCart }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#fff" },
        headerTitleStyle: {
          fontFamily: "serif",
          fontWeight: "700",
          fontSize: 20,
          color: "#000",
          letterSpacing: 1,
        },
        headerTintColor: "#000",
      }}
    >
      <Stack.Screen
        name="CartScreen"
        options={{ title: "Mi Carrito" }}
      >
        {(props) => <CartScreen {...props} cart={cart} setCart={setCart} />}
      </Stack.Screen>
      <Stack.Screen
        name="Checkout"
        options={{ title: "Checkout" }}
      >
        {(props) => <CheckoutScreen {...props} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

// 🔹 Stack para Perfil
function ProfileStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#fff" },
        headerTitleStyle: {
          fontFamily: "serif",
          fontWeight: "700",
          fontSize: 20,
          color: "#000",
          letterSpacing: 1,
        },
        headerTintColor: "#000",
      }}
    >
      <Stack.Screen
        name="ProfileScreen"
        component={ProfileScreen}
        options={{ title: "Perfil" }}
      />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const [cart, setCart] = useState([]);

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            const icons = {
              Inicio: "home",
              Carrito: "cart",
              Perfil: "person",
            };
            return <Ionicons name={icons[route.name]} size={size} color={color} />;
          },
          tabBarActiveTintColor: "#e67e22",
          tabBarInactiveTintColor: "gray",
          tabBarLabelStyle: {
            fontFamily: "serif",
            fontSize: 12,
            fontWeight: "600",
          },
          tabBarStyle: {
            backgroundColor: "#fff",
            borderTopColor: "#ddd",
            borderTopWidth: 1,
          },
          headerShown: false, // 🔹 oculta headers del Tab
        })}
      >
        <Tab.Screen name="Inicio">
          {() => <HomeStack cart={cart} setCart={setCart} />}
        </Tab.Screen>
        <Tab.Screen name="Carrito">
          {() => <CartStack cart={cart} setCart={setCart} />}
        </Tab.Screen>
        <Tab.Screen name="Perfil" component={ProfileStack} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}