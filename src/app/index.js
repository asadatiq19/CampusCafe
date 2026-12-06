
import { FlatList, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const menuItems = [
    { id: '1', name: 'Burger', price: 350 },
    { id: '2', name: 'Pizza', price: 500 },
    { id: '3', name: 'Biryani', price: 250 },
    { id: '4', name: 'Sandwich', price: 180 },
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
          <View style={styles.card}>
            <Text>{item.name}</Text>
            <Text>Rs. {item.price}</Text>
          </View>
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
  card: {
    padding: 15,
    borderWidth: 1,
    borderColor: 'gray',
    margin: 8,
  },
});
