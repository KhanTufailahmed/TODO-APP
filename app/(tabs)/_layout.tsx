import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

const TabsLayout = () => {
  return (
      <Tabs>
        <Tabs.Screen
          name="index"
          options={{
            title: "Todos",
          }}
        ></Tabs.Screen>
      </Tabs>
  );
};

const styles = StyleSheet.create({});

export default TabsLayout;
