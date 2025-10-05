import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Button,
  useWindowDimensions,
  TouchableWithoutFeedback,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';

export default function PlanCard({image, name, description, price}) {
  const nav = useNavigation();
  const {width, height} = useWindowDimensions();

  return (
    <View style={styles.card}>
      <Image
        source={{uri: image}}
        style={[styles.Image, {height: height * 0.3}]}></Image>

      <View
        style={{
          flexDirection: 'row',
          flexGrow: 1,
          justifyContent: 'space-between',
        }}>
        <Text
          style={{fontSize: 18, fontWeight: 'bold', flex: 1}}
          numberOfLines={1}
          ellipsizeMode="tail">
          {name}
        </Text>
        <Text
          style={{
            fontSize: 16,
            fontWeight: 'bold',
          }}>
          ₹{price}
        </Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
          flexGrow: 1,
          justifyContent: 'space-between',
        }}>
        <Text
          style={{color: '#555', flex: 1}}
          numberOfLines={1}
          ellipsizeMode="tail">
          {description}
        </Text>

        <Button
          title="Subscribe"
          onPress={() =>
            nav.navigate('PlanDetail', {image, name, description, price})
          }></Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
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
    height: 150,
    borderRadius: 10,
    marginBottom: 10,
    flex: 1,
    resizeMode: 'contain',
  },
});
