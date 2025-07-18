import { requireNativeModule } from 'expo';

import { HapticFeedbackTypes } from './HapticFeedback.types';

export default requireNativeModule<HapticFeedbackTypes>('HapticFeedbackModule');
