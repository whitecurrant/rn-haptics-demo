import React, { useMemo } from "react";
import { StyleSheet, View } from "react-native";
import { HapticFlatList } from "./HapticFlatList";

export default function Index() {
  const data = useMemo(() => new Array(100).fill(0), []);

  return (
    <HapticFlatList
      data={data}
      renderItem={() => <View style={styles.item} />}
      contentContainerStyle={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 24,
    marginHorizontal: 24,
    margin: 12,
    backgroundColor: "darkslateblue",
    borderRadius: 6,
  },
  list: {
    justifyContent: "center",
    paddingTop: 24,
  },
});
