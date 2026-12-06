
import { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import MenuCard from '../components/MenuCard';
export default function HomeScreen() {
  const [orderCount, setOrderCount] = useState(0);
  const [total, setTotal] = useState(0);

  const menuItems = [
    {
      id: '1',
      name: 'Burger',
      price: 350,
      details: 'Chicken burger',
    },
    {
      id: '2',
      name: 'Pizza',
      price: 500,
      details: 'Cheese pizza',
    },
    {
      id: '3',
      name: 'Biryani',
      price: 250,
    },
    {
      id: '4',
      name: 'Sandwich',
      price: 180,
      details: 'Grilled sandwich',
    },
    {
      id: '5',
      name: 'Juice',
      price: 120,
    },
  ];

  const handleAddToOrder = (price) => {
    setOrderCount(orderCount + 1);
    setTotal(total + price);
  };

  const handleClear = () => {
    setOrderCount(0);
    setTotal(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Campus Cafe</Text>

      <Text>{menuItems.length} items on the menu</Text>

      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAddToOrder(item.price)}
          />
        )}
        ListEmptyComponent={
          <Text>No items found</Text>
        }
      />

      <View style={styles.order}>
        <Text>Items: {orderCount}</Text>
        <Text>Total: Rs. {total}</Text>

        <TouchableOpacity onPress={handleClear} style={styles.button}>
          <Text style={styles.buttonText}>Clear Order</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: 'white',
  },
  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  order: {
    padding: 15,
    borderWidth: 1,
    borderColor: 'gray',
    marginTop: 10,
  },
  button: {
    backgroundColor: '#2e78a0',
    padding: 10,
    marginTop: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
