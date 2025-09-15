# About

This PoC React Native application demonstrates the implementation of multimodal user experience by synchronizing custom haptic feedback with animated UI elements with use of custom native modules.

The primary feature is a `FlatList` component that provides a dynamic tactile response as the user scrolls. This is achieved through a custom expo module that enables precise control over the device's haptic engine, creating a distinct "zipper" effect. The haptic feedback is synchronized with a circular progress bar, implemented with `react-native-svg` and `react-native-reanimated`, which visually represents the scroll progress.

Upon reaching the end of the list, the application triggers a terminal haptic event and a corresponding completion animation, providing a clear and satisfying conclusion to the user interaction.

The native module is written in Swift, and the application serves as a practical example of bridging native capabilities to a React Native application to enhance the user experience.

## Running the App

To run the app, you will need to have a React Native development environment set up. For help, see more information [here](https://docs.expo.dev/get-started/set-up-your-environment/)

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Run the app:**
   ```bash
   npx expo start
   ```

This will start the Metro bundler. You can then run the app on an iOS simulator or a physical device.

To fully experience the application, it is recommended to run it on a physical device. The core feature of this app is the tactile feedback, which cannot be replicated on a simulator.

**Note:** This application is currently configured for iOS only.
