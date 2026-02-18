import { registerWebModule, NativeModule } from 'expo';

import { ExpoPhoneNumberHintAutofillModuleEvents } from './ExpoPhoneNumberHintAutofill.types';

class ExpoPhoneNumberHintAutofillModule extends NativeModule<ExpoPhoneNumberHintAutofillModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
}

export default registerWebModule(ExpoPhoneNumberHintAutofillModule, 'ExpoPhoneNumberHintAutofillModule');
