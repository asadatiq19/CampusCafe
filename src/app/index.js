
import { FlatList, StyleSheet, Text, View } from 'react-native';
import MenuCard from '../components/MenuCard';

export default function HomeScreen() {
  const menuItems = [
    { id: '1', name: 'Burger', price: 350, details: 'Chicken burger' },
    { id: '2', name: 'Pizza', price: 500, details: 'Cheese pizza' },
    { id: '3', name: 'Biryani', price: 250 },
    { id: '4', name: 'Sandwich', price: 180, details: 'Grilled sandwich' },
    { id: '5', name: 'Juice', price: 120 },
  ];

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
          />
        )}
        ListEmptyComponent={<Text>No items found</Text>}
      />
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
});
