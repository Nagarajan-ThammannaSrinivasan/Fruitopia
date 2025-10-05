import {Button, Text, View, ScrollView} from 'react-native';
import {StyleSheet} from 'react-native';
import React, {useRef} from 'react';

import {
  NavigationContainer,
  useNavigation,
  getFocusedRouteNameFromRoute,
} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createStackNavigator} from '@react-navigation/stack';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {SafeAreaView} from 'react-native-safe-area-context';
import Plans from './components/Plans';
import PlanDetailInfo from './components/PlanDetailInfo';

const Drawer = createDrawerNavigator();
function MyDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={{
        gestureEnabled: true,
        swipeEdgeWidth: 100,
        drawerPosition: 'right',
      }}>
      <Drawer.Screen name="Fruitopia" component={PlansNavigator} />
      <Drawer.Screen name="Profile" component={DetailsScreen} />
      <Drawer.Screen name="Orders" component={DetailsScreen} />
      <Drawer.Screen name="Track" component={DetailsScreen} />
      <Drawer.Screen name="Refer A Friend" component={DetailsScreen} />
    </Drawer.Navigator>
  );
}

function HomeScreen() {
  const nav = useNavigation();
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
      <View
        style={{
          height: 300,
          backgroundColor: '#ffeecc',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Text style={{fontSize: 24}}>💰 Products section</Text>
      </View>
    </SafeAreaView>
  );
}

function ContactUs() {
  const pricingRef = useRef();
  const featuresRef = useRef();

  const scrollTo = ref => {
    ref.current?.measureLayout(scrollViewRef.current, (x, y) => {
      scrollViewRef.current.scrollTo({y, animated: true});
    });
  };

  const scrollViewRef = useRef();

  return (
    <>
      {/* <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          padding: 10,
        }}>
        <Button title="Pricing" onPress={() => scrollTo(pricingRef)} />
        <Button title="Features" onPress={() => scrollTo(featuresRef)} />
      </View> */}

      <ScrollView ref={scrollViewRef}>
        <View
          style={{height: 300, justifyContent: 'center', alignItems: 'center'}}>
          <Text style={{fontSize: 24}}>🏠 Call us Section</Text>
        </View>

        <View
          ref={pricingRef}
          style={{
            height: 300,
            backgroundColor: '#ffeecc',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Text style={{fontSize: 24}}>💰 Corporate Offers Section</Text>
        </View>

        <View
          ref={featuresRef}
          style={{
            height: 300,
            backgroundColor: '#cceeff',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Text style={{fontSize: 24}}>✨ Franchise Section</Text>
        </View>
      </ScrollView>
    </>
  );
}

function DetailsScreen() {
  const nav = useNavigation();
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
      <Text style={{backgroundColor: 'white'}}>Hello, Home!</Text>
      <Text style={{backgroundColor: 'white'}}>This is the Home Screen.</Text>
      {/* <Details /> */}
      <Button title="Det" onPress={() => nav.push('Details')}></Button>
    </SafeAreaView>
  );
}

export default function app() {
  return (
    <NavigationContainer>
      <PlansNavigator />
    </NavigationContainer>
  );
}

const Tab = createBottomTabNavigator();

function RootStack() {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          // You can return any component that you like here!
          return;
        },
        tabBarActiveTintColor: 'white',
        tabBarInactiveTintColor: 'white',
        tabBarLabelPosition: 'beside-icon',
        tabBarLabelStyle: {
          fontSize: 14,
          fontFamily: 'Georgia',
          fontWeight: 300,
        },
        tabBarStyle: {
          backgroundColor: 'tomato',
          height: 70,
          borderTopWidth: 0,
        },
      })}>
      <Tab.Screen
        name="Plans"
        component={Plans}
        options={{headerShown: false}}
      />
      <Tab.Screen name="Profile" component={FAQScreen} />
      <Tab.Screen name="Contact Us" component={ContactUs} />
    </Tab.Navigator>
  );
}

const stack = createStackNavigator();
function PlansNavigator() {
  return (
    <stack.Navigator>
      <stack.Screen
        options={{headerShown: false}}
        name="Plans"
        component={RootStack}
      />
      <stack.Screen
        name="PlanDetail"
        component={PlanDetailInfo}
        options={{tabBarStyle: {display: 'none'}}}
      />
    </stack.Navigator>
  );
}

function FeaturesScreen() {
  return (
    <View
      style={{
        height: 300,
        backgroundColor: '#ffeecc',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <Text style={{fontSize: 24}}>💰 Features</Text>
    </View>
  );
}

function FAQScreen() {
  return (
    <View
      style={{
        height: 300,
        backgroundColor: '#ffeecc',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <Text style={{fontSize: 24}}>💰 FAQs</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    height: 70,
    alignItems: 'center',
  },
  tabButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
