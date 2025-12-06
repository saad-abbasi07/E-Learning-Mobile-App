import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface TabBarIconProps {
  focused: boolean;
  name: 'home' | 'compass' | 'book';
  label: string;
}

const TabBarIcon: React.FC<TabBarIconProps> = ({ focused, name, label }) => (
  <View style={styles.tabBarItem}>
    <Ionicons 
      name={focused ? name : `${name}-outline` as any} 
      color={focused ? '#7F56D9' : '#98A2B3'} 
      size={24}
      style={styles.tabBarIcon}
    />
    <Text style={[styles.tabBarLabel, focused && styles.tabBarLabelActive]}>
      {label}
    </Text>
    {focused && <View style={styles.activeIndicator} />}
  </View>
);

const tabs = [
  {
    name: "(tabs)/index",
    iconName: "home",
    label: "Home"
  },
  {
    name: "(tabs)/explore",
    iconName: "compass",
    label: "Explore"
  },
  {
    name: "(tabs)/courses",
    iconName: "book",
    label: "My Courses"
  }
] as const;

export default function TabsLayout() {
  return (
    <View style={styles.container}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            height: 50,
            borderTopWidth: 0,
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            borderTopLeftRadius: 0,
            borderTopRightRadius: 0,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 5,
            paddingBottom: 0,
            margin: 0,
          },
          tabBarItemStyle: {
            height: 50,
            padding: 0,
            margin: 0,
          },
        }}
      >
        {tabs.map((tab) => (
          <Tabs.Screen
            key={tab.name}
            name={tab.name}
            options={{
              tabBarIcon: ({ focused }) => (
                <TabBarIcon 
                  focused={focused} 
                  name={tab.iconName as any} 
                  label={tab.label} 
                />
              ),
            }}
          />
        ))}
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  tabBarItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    position: 'relative',
    paddingTop: 8,
  },
  tabBarIcon: {
    marginBottom: 4,
  },
  tabBarLabel: {
    fontSize: 10,
    color: '#98A2B3',
    fontFamily: 'System',
    fontWeight: '500',
    marginTop: 2,
    position: 'relative',
  },
  tabBarLabelActive: {
    color: '#7F56D9',
    fontWeight: '500',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -8, // Position it below the label
    left: '50%',
    transform: [{ translateX: -2 }], // Half of width to center it
    width: 4,
    height: 4,
    backgroundColor: '#7F56D9',
    borderRadius: 2,


  },
});
