import React from 'react';
import {FlatList, Text, View, StyleSheet} from 'react-native';
import PlanCard from './PlanCard';
import MiniBowl from '../assets/mini-bowl.jpg';
import LargeBowl from '../assets/large-bowl.png';
import BowlType from './BowlType';

const bowlTypes = [
  {
    id: '1',
    name: 'Mini',
    image: MiniBowl,
  },
  {
    id: '2',
    name: 'Large',
    image: LargeBowl,
  },
];

const bowlItems = [
  {
    id: '1',
    name: 'Paneer Butter Masala',
    description:
      'Rich tomato gravy with soft paneer.. Fresh & Nutritious, Every Day 🍎🥭 New to fruit bowls? Our Standard Plan delivers a curated mix of fresh, flavorful fruits from Monday to Saturday—perfect for building or maintaining a healthy habit. A simple, delicious way to enjoy nature’s best. 🌿✨',
    price: 150,
    bowlTypeId: '1',
    image:
      'https://b.zmtcdn.com//data//pictures//3//20666453//32685449510aca21ff5b255b6a4017d5_featured_v2.jpg',
  },
  {
    id: '2',
    name: 'Biryani',
    bowlTypeId: '1',
    description:
      'Aromatic basmati rice with spices. Made with love from hyderabad!! Fresh & Nutritious, Every Day 🍎🥭 New to fruit bowls? Our Standard Plan delivers a curated mix of fresh, flavorful fruits from Monday to Saturday—perfect for building or maintaining a healthy habit. A simple, delicious way to enjoy nature’s best. 🌿✨',
    price: 220,
    image:
      'https://b.zmtcdn.com/data/pictures/3/21140293/c980f7346b78f6f5cdfb29c46ff83f25_o2_featured_v2.jpg',
  },
  {
    id: '3',
    name: 'Punjabi by Nature',
    bowlTypeId: '2',
    description:
      'Authentic Punjabi cuisine with a modern twist. Its from Original Ludhiana!!Fresh & Nutritious, Every Day 🍎🥭 New to fruit bowls? Our Standard Plan delivers a curated mix of fresh, flavorful fruits from Monday to Saturday—perfect for building or maintaining a healthy habit. A simple, delicious way to enjoy nature’s best. 🌿✨',
    price: 265,
    image:
      'https://b.zmtcdn.com/data/pictures/5/21620435/60fe24d4dc39b49f5d2fd037a51ba878_featured_v2.jpg',
  },
];

function Plans() {
  const [selectedBowlType, setSelectedBowlType] = React.useState('1');
  const filteredBowlItems = bowlItems.filter(
    i => i.bowlTypeId === selectedBowlType,
  );
  const [isBowlTypeSelected, setIsBowlTypeSelected] = React.useState(false);
  return (
    <View style={{flex: 1}}>
      <View>
        <FlatList
          data={bowlTypes}
          numColumns={2}
          columnWrapperStyle={styles.row}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item}) => (
            <BowlType
              image={item.image}
              name={item.name}
              isSelected={item.id === selectedBowlType}
              onSelect={() => setSelectedBowlType(item.id)}></BowlType>
          )}></FlatList>
      </View>
      <FlatList
        style={{flex: 1}}
        data={filteredBowlItems}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item}) => (
          <PlanCard
            image={item.image}
            name={item.name}
            description={item.description}
            price={item.price}></PlanCard>
        )}></FlatList>
    </View>
  );
}

export default Plans;

const styles = StyleSheet.create({
  row: {
    justifyContent: 'space-between', // or 'space-around'
    marginBottom: 10,
  },
});
