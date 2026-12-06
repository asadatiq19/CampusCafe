
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function MenuCard({ name, price, details, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.card}>
        <Text style={styles.name}>{name}</Text>
        <Text>Price: Rs. {price}</Text>
        <Text>{details || 'No details yet'}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 15,
    margin: 8,
    borderRadius: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
