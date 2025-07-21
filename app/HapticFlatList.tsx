import HapticFeedback from "@/modules/haptic-feedback/src/HapticFeedbackModule";
import React from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  runOnJS,
  useAnimatedReaction,
  useAnimatedScrollHandler,
  useDerivedValue,
  useSharedValue,
} from "react-native-reanimated";
import { ProgressBar } from "./ProgressBar";

const hapticConfig = {
  startOffset: 30,
  segmentCount: 40,
  endOffset: 80,
  impactFactor: 0.08,
};

export function HapticFlatList<ItemT>(
  props: Omit<
    React.ComponentProps<typeof Animated.FlatList<ItemT>>,
    "onScroll"
  >,
) {
  const offsetY = useSharedValue(0);
  const touchState = useSharedValue<"active" | "complete" | "inactive">(
    "inactive",
  );
  const isBouncing = useSharedValue(false);

  const hapticImpact = (impact: number) => {
    HapticFeedback.customImpact(impact);
  };

  const hapticImpactFinal = () => {
    HapticFeedback.mediumImpact();
  };

  const progress = useDerivedValue(() => {
    if (isBouncing.value) {
      return 0;
    }
    return (
      Math.max(
        0,
        Math.min(
          hapticConfig.endOffset,
          offsetY.value - hapticConfig.startOffset,
        ),
      ) / hapticConfig.endOffset
    );
  }, [offsetY]);

  useAnimatedReaction(
    () => {
      const step = 100 / hapticConfig.segmentCount;
      const hepticSegment = Math.ceil((progress.value * 100) / step);
      return hepticSegment;
    },
    (segment, prevSegment) => {
      if (segment !== prevSegment) {
        runOnJS(hapticImpact)(hapticConfig.impactFactor * Math.sqrt(segment));
      }
    },
  );

  useAnimatedReaction(
    () => progress.value === 1,
    (isComplete) => {
      if (isComplete) {
        touchState.value = "complete";
        runOnJS(hapticImpactFinal)();
      } else {
        touchState.value = "active";
      }
    },
  );

  const scrollHandler = useAnimatedScrollHandler((event) => {
    const direction = -offsetY.value < event.contentOffset.y ? "up" : "down";
    offsetY.value = -event.contentOffset.y;
    if (touchState.value === "inactive" && direction === "down") {
      // overshoot from inertia, should not set any progress
      isBouncing.set(true);
    }
    if (isBouncing.value && offsetY.value < 1) {
      isBouncing.set(false);
    }
  });

  return (
    <View style={styles.container}>
      <ProgressBar progress={progress} touchState={touchState} />
      <Animated.FlatList<ItemT>
        {...props}
        onScroll={scrollHandler}
        onTouchStart={() => {
          touchState.value = "active";
        }}
        onTouchEnd={() => {
          touchState.value = "inactive";
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
  },
});
