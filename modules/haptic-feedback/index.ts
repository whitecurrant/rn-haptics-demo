// Reexport the native module. On web, it will be resolved to HapticFeedbackModule.web.ts
// and on native platforms to HapticFeedbackModule.ts
export * from './src/HapticFeedback.types';
export { default } from './src/HapticFeedbackModule';

