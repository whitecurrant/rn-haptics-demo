import HapticFeedback from "@/modules/haptic-feedback/src/HapticFeedbackModule";
import { StyleSheet, View } from "react-native";
import Animated, { runOnJS, useAnimatedScrollHandler, useSharedValue } from "react-native-reanimated";



const hapticConfig = {
  startOffset:20,
  segmentCount:50,
  endOffset:100,
  impactFactor:0.08
}

export default function Index() {

  const offsetY = useSharedValue(0);
  const currentHapticSegment = useSharedValue(0);

  const hapticImpact = (impact: number) => {
    HapticFeedback.customImpact(impact);
  }

  const hapticImpactFinal = () => {
    HapticFeedback.mediumImpact()
  }


  const scrollHandler = useAnimatedScrollHandler((event, ctx) => {
    const y = event.contentOffset.y;

    const { startOffset, endOffset,segmentCount, impactFactor } = hapticConfig;

    if (y > -startOffset) {
      currentHapticSegment.value = 0;
      return;
    }
    if (y < -endOffset){
      // In case the scroll handler skips over the last segment during fast scroll, call final impact manually
      if (currentHapticSegment.value !== segmentCount){
        currentHapticSegment.value = segmentCount;
        runOnJS(hapticImpactFinal)();
      }
      return;
    }
    const step = (endOffset - startOffset)/segmentCount;

    const scrollSegment = Math.ceil((-y - startOffset)/step);

  
    if (currentHapticSegment.value !== scrollSegment) {
      currentHapticSegment.value = scrollSegment;
      if (scrollSegment === segmentCount){
        runOnJS(hapticImpactFinal)();
      } else {
        runOnJS(hapticImpact)(impactFactor * Math.sqrt(scrollSegment))}
    }
  });
  return (
    <Animated.ScrollView
      onScroll={scrollHandler}
      contentContainerStyle={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View>

      {new Array(100).fill(0).map((_, index) => (
        <View style={[styles.button, { backgroundColor: "blue", height: 100, width: 100 }]} key={index}>
        </View>
      ))}
      </View>
    </Animated.ScrollView>
  );
}


const styles = StyleSheet.create({
  button: {
    padding: 10,
    margin: 10,
    backgroundColor: "tomato",
  },
});