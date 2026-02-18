import { NativeModule, requireNativeModule } from 'expo';

import { ExpoPhoneNumberHintAutofillModuleEvents } from './ExpoPhoneNumberHintAutofill.types';

declare class ExpoPhoneNumberHintAutofillModule extends NativeModule<ExpoPhoneNumberHintAutofillModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<ExpoPhoneNumberHintAutofillModule>('ExpoPhoneNumberHintAutofill');
