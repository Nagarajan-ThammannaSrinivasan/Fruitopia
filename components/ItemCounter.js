import {Button} from '@react-navigation/elements';
import React from 'react';
import {
  Text,
  View,
  StyleSheet,
  Pressable,
  useWindowDimensions,
  TouchableOpacity,
  Alert,
} from 'react-native';

export function ItemCounter({
  itemName,
  price,
  quantity,
  defaultCount,
  variants,
  isAddOn,
}) {
  const {width, height} = useWindowDimensions();
  const [isSubscribed, setIsSubscribed] = React.useState(false);
  const [count, setCount] = React.useState(defaultCount);
  const [total, setTotal] = React.useState(price * defaultCount);
  const [variantSelected, setVariantSelected] = React.useState(null);

  const hasVariants = () => variants.length > 0;

  function handleDecrement() {
    setCount(prev => {
      const newCount = prev - 1;
      if (newCount < 1 && !isAddOn) {
        setIsSubscribed(false);
      }
      if (isAddOn && hasVariants()) {
        if (newCount < 1) {
          setVariantSelected(null);
        }
        if (variantSelected == null) {
          setTotal(0);
        } else {
          setTotal(
            newCount *
              (variantSelected.variant_price == 'parent'
                ? price
                : variantSelected.variant_price),
          );
        }
      } else if (isAddOn && !hasVariants()) {
        setTotal(newCount * price);
      }
      if (!isAddOn) {
        setTotal(newCount * price);
      }
      return newCount;
    });
  }

  function handleIncrement() {
    setCount(prev => {
      const newCount = prev + 1;
      calculateTotalCost(newCount);
      return newCount;
    });
  }

  function calculateTotalCost(count, variant) {
    if (isAddOn && hasVariants()) {
      if (variant == null) {
        setVariantSelected(variants[0]);
        setTotal(
          count *
            (variants[0].variant_price == 'parent'
              ? price
              : variants[0].variant_price),
        );
      } else {
        console.log(variant);
        setTotal(
          count *
            (variant.variant_price == 'parent' ? price : variant.variant_price),
        );
      }
    } else if (isAddOn && !hasVariants()) {
      setTotal(count * price);
    }
    if (!isAddOn) {
      setTotal(count * price);
    }
  }

  function getVariantBorderStyle(userSelectedVariant, pressed) {
    let style = {
      borderWidth: 1.25,
      borderColor: '#000',
      borderRadius: 8,
      padding: 10,
      marginVertical: 5,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 2,
    };
    console.log(userSelectedVariant, variantSelected);
    if (userSelectedVariant.variant_name === variantSelected?.variant_name) {
      style = {...style, borderColor: 'tomato', borderWidth: 1.25};
    }
    return style;
  }

  function selectVariant(variant) {
    console.log(variant);
    setVariantSelected(prev => {
      calculateTotalCost(count, variant);
      return variant;
    });
  }

  return (
    <View
      style={[
        styles.container,
        {
          flexDirection: 'row',
          flex: 1,
          flexWrap: 'wrap',
        },
      ]}>
      <View
        style={{
          flexDirection: 'column',
          width: width * 0.4,
        }}>
        <Text style={styles.itemName}> {itemName}</Text>;
        <Text style={styles.itemQuantity}> {quantity}</Text>;
      </View>
      <View
        style={[
          styles.itemPriceContainer,
          {
            width: width * 0.2,
          },
        ]}>
        <Text style={styles.itemPrice}> {price}</Text>;
      </View>
      <View
        style={[
          {
            width: width * 0.2,
            alignItems: 'center',
          },
        ]}>
        <View
          style={[
            styles.countIncrementer,
            {
              flexDirection: 'row',
            },
          ]}>
          <Pressable
            style={styles.sideButton}
            onPress={() => handleDecrement()}
            disabled={count === 0}>
            <Text style={styles.symbol}>-</Text>
          </Pressable>
          <View style={styles.countContainer}>
            <Text style={styles.count}>{count}</Text>
          </View>
          <Pressable
            style={styles.sideButton}
            onPress={() => handleIncrement()}>
            <Text style={styles.symbol}>+</Text>
          </Pressable>
        </View>
      </View>

      <View
        style={[
          styles.itemPriceContainer,
          {
            width: width * 0.1,
          },
        ]}>
        <Text>{total} </Text>;
      </View>

      <View style={{paddingBottom: 20}}>
        {variants.length > 0 ? (
          <View
            style={{
              flexDirection: 'column',
              flexWrap: 'wrap',
              paddingLeft: 10,
            }}>
            {variants.map((variant, index) => (
              <View
                style={{
                  flexDirection: 'row',
                  width: width * 0.4,
                }}
                key={index}>
                <Pressable
                  style={({pressed}) => getVariantBorderStyle(variant, pressed)}
                  onPress={() => selectVariant(variant)}>
                  <Text
                    style={[
                      styles.itemName,
                      {
                        fontWeight: 'normal',
                        width: width * 0.4,
                        alignItems: 'left',
                      },
                    ]}>
                    {variant.variant_name}
                  </Text>
                </Pressable>
                <Text
                  style={[
                    styles.itemPrice,
                    {
                      width: width * 0.2,
                      alignItems: 'center',
                      justifyContent: 'center',
                      verticalAlign: 'center',
                      textAlign: 'center',
                      padding: 10,
                      marginVertical: 5,
                      shadowColor: '#000',
                      shadowOpacity: 0.1,
                      shadowRadius: 2,
                    },
                  ]}>
                  {variant.variant_price == 'parent'
                    ? null
                    : variant.variant_price}
                </Text>
              </View>
            ))}
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    elevation: 3,
    shadowRadius: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.9,
    shadowRadius: 4,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    fontcolor: 'black',
  },
  itemQuantity: {
    fontSize: 16,
    fontWeight: 'normal',
    fontcolor: 'gray',
    verticalAlign: 'start',
  },
  itemPriceContainer: {
    verticalAlign: 'center',
    alignItems: 'center',
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  sideButton: {
    paddingHorizontal: 10,
    paddingVertical: 1,
    backgroundColor: 'tomato',
    justifyContent: 'center',
    alignItems: 'center',
  },
  symbol: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  countContainer: {
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  count: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  countIncrementer: {
    borderWidth: 1.1,
    borderColor: 'tomato',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    verticalAlign: 'center',
  },
});
