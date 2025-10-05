import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  useWindowDimensions,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useResponsiveImageStyle} from '../Utilities/responsiveImageStyle';

export default function BowlType({image, name, isSelected, onSelect}) {
  console.log(name);
  const {width, height} = useWindowDimensions();
  // const responsiveImageStyle = useResponsiveImageStyle(, 0.3);
  return (
    <TouchableOpacity
      style={{
        width: width * 0.5,
        height: height * 0.3,
        padding: 10,
        alignItems: 'center',
        justifyContent: 'center',
      }}
      onPress={onSelect}>
      <View style={[styles.card, isSelected && styles.cardSelected, {flex: 1}]}>
        <Image
          source={image}
          style={[styles.Image, {width: '100%', height: '80%'}]}></Image>
        <Text
          style={{
            fontSize: 18,
            fontWeight: 'bold',
            flex: 1,
            textAlign: 'center',
            fontcolor: 'black',
          }}
          numberOfLines={1}
          ellipsizeMode="tail">
          {name}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    marginVertical: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.9,
    shadowRadius: 4,
    width: '100%',
  },
  Image: {
    width: '100%',
    height: undefined,
    borderRadius: 10,
    marginBottom: 10,
    resizeMode: 'contain',
  },
  cardSelected: {
    borderColor: 'tomato',
    borderWidth: 2,
  },
});
