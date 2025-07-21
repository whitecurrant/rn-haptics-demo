import React from "react";
import { StyleSheet } from "react-native";
import Animated, {
  interpolate,
  SharedValue,
  useAnimatedProps,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import Svg, { Circle, Defs, LinearGradient, Stop } from "react-native-svg";

const AnimatedSvg = Animated.createAnimatedComponent(Svg);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type Props = {
  progress: SharedValue<number>;
  touchState: SharedValue<"inactive" | "active" | "complete">;
  size?: number;
  width?: number;
};

export const ProgressBar = ({
  size = 32,
  width = 6,
  progress,
  touchState,
}: Props) => {
  const r = (size - width) / 2;
  const c = 2 * Math.PI * r;
  const center = size / 2;

  const finishAnimation = useSharedValue(0);
  const zoomAnimation = useSharedValue(0);

  useAnimatedReaction(
    () => touchState.value,
    (current, prev) => {
      if (prev === "active" && current === "complete") {
        zoomAnimation.value = withSequence(
          withSpring(1, { mass: 0.2 }),
          withSpring(0, { mass: 0.2 }),
        );
      } else if (prev === "complete" && current === "inactive") {
        finishAnimation.value = withTiming(1, { duration: 300 }, (finished) => {
          if (finished) {
            finishAnimation.set(0);
          }
        });
      }
    },
  );

  const animatedProps = useAnimatedProps(() => {
    if (touchState.value !== "complete" && !finishAnimation.value) {
      return {
        strokeDashoffset: c - c * progress.value,
      };
    }
    return {};
  });

  const finishAnimationStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          rotate: `${interpolate(finishAnimation.value, [0, 1], [0, 360])}deg`,
        },
        { scale: interpolate(finishAnimation.value, [0, 1], [1, 0.7]) },
      ],
      opacity: interpolate(finishAnimation.value, [0, 1], [1, 0]),
    };
  });

  const zoomAnimationStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: interpolate(zoomAnimation.value, [0, 1], [1, 1.2]) },
      ],
    };
  });

  return (
    <Animated.View style={[styles.progressContainer, zoomAnimationStyle]}>
      <AnimatedSvg width={size} height={size} style={[finishAnimationStyle]}>
        <Defs>
          <LinearGradient
            id="progressGradient"
            x1="50%"
            y1="150%"
            x2="0%"
            y2="0%"
          >
            <Stop offset="0%" stopColor="rgba(255, 0, 0, 0)" stopOpacity="0" />
            <Stop
              offset="100%"
              stopColor="rgba(0, 0, 255, 1)"
              stopOpacity="1"
            />
          </LinearGradient>
        </Defs>
        <AnimatedCircle
          cx={center}
          cy={center}
          r={r}
          stroke={"url(#progressGradient)"}
          strokeWidth={width}
          fill="transparent"
          strokeDasharray={c}
          strokeDashoffset={c}
          strokeLinecap="round"
          animatedProps={animatedProps}
          transform={`rotate(-90 ${center} ${center})`}
        />
      </AnimatedSvg>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  progressContainer: {
    left: 0,
    right: 0,
    top: 0,
    alignItems: "center",
    padding: 12,
    position: "absolute",
  },
});
