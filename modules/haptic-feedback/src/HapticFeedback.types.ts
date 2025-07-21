export interface HapticFeedbackTypes {
  lightImpact(): Promise<void>;
  mediumImpact(): Promise<void>;
  heavyImpact(): Promise<void>;
  rigidImpact(): Promise<void>;
  softImpact(): Promise<void>;
  customImpact(intensity: number): Promise<void>;
}
