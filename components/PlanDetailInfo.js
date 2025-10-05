// import {useNavigation} from '@react-navigation/native';
import React, {useEffect} from 'react';
import {sha512} from 'js-sha512';
import {
  View,
  Pressable,
  Text,
  StyleSheet,
  Image,
  NativeModules,
  ScrollView,
  SafeAreaView,
  Button,
  useWindowDimensions,
} from 'react-native';
const {PayUBizSdk} = NativeModules;

import {NativeEventEmitter} from 'react-native';
import {ItemCounter} from './ItemCounter';

const addOns = [
  {name: 'Boiled Egg', price: 360, quantity: '1 per day', variants: []},
  {
    name: 'Dry Fruits',
    price: 1899,
    quantity: '',
    variants: [
      {variant_name: 'Almonds', variant_provide: 4, variant_price: 'parent'},
      {variant_name: 'Walnuts', variant_provide: 2, variant_price: 'parent'},
      {variant_name: 'Cashews', variant_provide: 3, variant_price: 'parent'},
      {variant_name: 'Pistachios', variant_provide: 6, variant_price: 'parent'},
      {variant_name: 'Raisins', variant_provide: 8, variant_price: 'parent'},
      {variant_name: 'Dates', variant_provide: 2, variant_price: 'parent'},
      {
        variant_name: 'Anjeer(Figs)',
        variant_provide: 1,
        variant_price: 'parent',
      },
    ],
  },
  {
    name: 'Ragi Ambali',
    price: 1899,
    quantity: '350ml per day',
    variants: [],
  },
  {name: 'Sprouts', price: 1199, quantity: '200g per day', variants: []},
  {
    name: 'Detox Water',
    price: 1199,
    quantity: '350ml per day',
    variants: [
      {variant_name: 'Lemon', variant_provide: 1, variant_price: 'parent'},
      {variant_name: 'Mint', variant_provide: 1, variant_price: 'parent'},
      {variant_name: 'Ginger', variant_provide: 1, variant_price: 'parent'},
      {variant_name: 'Herbal', variant_provide: 1, variant_price: 'parent'},
    ],
  },
  {
    name: 'Cold Press Juice',
    price: null,
    quantity: '350ml per day',
    variants: [
      {
        variant_name: 'Dry Fruit juice',
        variant_provide: 1,
        variant_price: 3999,
      },
      {
        variant_name: 'Apple Beetroot carrot juice',
        variant_provide: 1,
        variant_price: 3299,
      },
      {
        variant_name: 'Pineapple juice',
        variant_provide: 1,
        variant_price: 2799,
      },
      {
        variant_name: 'Cucumber Mint Lemon juice',
        variant_provide: 1,
        variant_price: 2499,
      },
      {
        variant_name: 'Bottlegourd juice',
        variant_provide: 1,
        variant_price: 2299,
      },
      {
        variant_name: 'Watermelon juice',
        variant_provide: 1,
        variant_price: 2099,
      },
    ],
  },
];

export default function PlanDetailInfo({route}) {
  var params = route.params;
  var {image, name, description, price} = params;
  console.log(params);
  useEffect(() => {
    const eventEmitter = new NativeEventEmitter(PayUBizSdk);

    payUOnPaymentSuccess = eventEmitter.addListener(
      'onPaymentSuccess',
      onPaymentSuccess,
    );
    payUOnPaymentFailure = eventEmitter.addListener(
      'onPaymentFailure',
      onPaymentFailure,
    );
    payUOnPaymentCancel = eventEmitter.addListener(
      'onPaymentCancel',
      onPaymentCancel,
    );
    payUOnError = eventEmitter.addListener('onError', onError);
    payUGenerateHash = eventEmitter.addListener('generateHash', generateHash);
    //Unregister eventEmitters here
    return () => {
      console.log('Unsubscribed!!!!');
      payUOnPaymentSuccess.remove();
      payUOnPaymentFailure.remove();
      payUOnPaymentCancel.remove();
      payUOnError.remove();
      payUGenerateHash.remove();
    };
  }, ['9cZOtVFH6sBrZfDjahwLkiD464qdgtZD']);

  onPaymentSuccess = e => {
    console.log(e.merchantResponse);
    console.log(e.payuResponse);
    // displayAlert('onPaymentSuccess', JSON.stringify(e));
  };
  onPaymentFailure = e => {
    console.log(e);
    console.log(e.merchantResponse);
    console.log(e.payuResponse);
    // displayAlert('onPaymentFailure', JSON.stringify(e));
  };
  onPaymentCancel = e => {
    console.log('onPaymentCancel isTxnInitiated -' + e);
    // displayAlert('onPaymentCancel', JSON.stringify(e));
  };
  onError = e => {
    console.log(e);
    // displayAlert('onError', JSON.stringify(e));
  };
  generateHash = e => {
    console.log(e.hashName);
    console.log(e.hashString);
    sendBackHash(e.hashName, e.hashString + '9cZOtVFH6sBrZfDjahwLkiD464qdgtZD');
  };

  const sendBackHash = async (hashName, hashData) => {
    console.log(hashName);
    var hashValue = calculateHash(hashData);
    var result = {[hashName]: hashValue};
    console.log(result);
    PayUBizSdk.hashGenerated(result);
  };

  calculateHash = data => {
    var result = sha512(data);
    return result;
  };

  var param = {
    key: 'xr1xHe',
    transactionId: '123456', // Unique transaction ID
    amount: price.toString(), // Amount in string format
    productInfo: 'Plan',
    firstName: 'John',
    email: 'abc@gmail.com',
    phone: '9787300125',
    environment: '0',
    android_surl: 'https://www.payu.in/success',
    android_furl: 'https://www.payu.in/failure',
    ios_surl: 'https://www.payu.in/success',
    ios_furl: 'https://www.payu.in/failure',
    user_token: 'Abc_1234567890',
    userCredential: 'umang:arya',
  };
  var config = {
    primaryColor: '#FF6347',
    secondaryColor: '#ff7887',
    merchantLogo:
      'https://www.payu.in/wp-content/uploads/2018/06/payu-logo.png',
    merchantName: 'Fruitopia',
    cartDetails: [{Order: 'Value'}, {'Key Name': '2*100 = 400'}],
  };
  var a = {
    payUPaymentParams: param,
    payUCheckoutProConfig: config,
  };

  const [isSubscribed, setIsSubscribed] = React.useState(false);
  // const [count, setCount] = React.useState(0);
  const [total, setTotal] = React.useState(0);

  const {width, height} = useWindowDimensions();
  return (
    <SafeAreaView style={{flex: 1}}>
      <ScrollView style={styles.card}>
        <Image
          source={{uri: image}}
          style={[
            styles.Image,
            {height: height * 0.3, resizeMode: 'contain'},
          ]}></Image>
        <Text
          style={{
            fontSize: 18,
            fontWeight: 'bold',
            textAlign: 'center',
          }}>
          {name}
        </Text>
        <Text
          style={{
            color: '#555',
            fontSize: 16,
            paddingBottom: 10,
            textAlign: 'justify',
          }}>
          {description}
        </Text>
        {!isSubscribed ? (
          <Button
            title="Add"
            onPress={() => {
              setIsSubscribed(true);
              // setCount(prev => {
              //   const newCount = prev + 1;

              //   setTotal(newCount * price);
              //   return newCount;
              // });
            }}></Button>
        ) : (
          <View>
            <ItemCounter
              itemName={name}
              defaultCount={1}
              price={price}
              quantity="240 to 320 gms"
              variants={0}
              isAddOn={false}></ItemCounter>
            <Text
              style={{
                fontSize: 20,
                fontWeight: 'bold',
                textAlign: 'Left',
                margin: 10,
              }}>
              Add-Ons
            </Text>
            <View style={{gap: 20, flex: 1, paddingBottom: 50}}>
              {addOns.map((item, index) => (
                <ItemCounter
                  key={index}
                  itemName={item.name}
                  defaultCount={0}
                  price={item.price}
                  quantity={item.quantity}
                  variants={item.variants}
                  isAddOn={true}></ItemCounter>
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title={`Checkout ${total} ₹`}
          // disabled={!isSubscribed || count <= 0}
          onPress={() => {
            // setTotal(count * price);
            a.payUPaymentParams.amount = total.toString();
            PayUBizSdk.openCheckoutScreen(a);
          }}></Button>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    // borderRadius: 20,
    padding: 20,
    // marginVertical: 10,
    elevation: 3,
    // shadowColor: '#000',
    // shadowOffset: {width: 0, height: 2},
    // shadowOpacity: 0.9,
    // shadowRadius: 4,
    width: '100%',
    flex: 1,
  },
  Image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 10,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 40,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#ccc',
  },
  container: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: 'tomato',
    borderRadius: 8,
    overflow: 'visible',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  sideButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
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
});
