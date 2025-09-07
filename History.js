import { StyleSheet, Text, View, FlatList } from 'react-native';

export default function History({ route }) {

  const { list } = route.params;

  return (
    <View style={styles.container}>
      <View style={{ alignItems: 'center' }}>
        <View style={{ flex: 0.5 }}>
          <Text style={{ fontWeight: 'bold', color: 'white', marginTop: 200 }}>Historia</Text>
        </View>
        <FlatList data={list} renderItem={({ item }) => <Text style={{ color: 'white' }}>{item}</Text>} style={{ fontWeight: 'bold' }}></FlatList>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#c80303ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});