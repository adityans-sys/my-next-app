import { registerWebModule, NativeModule } from 'expo';

import { ExpoOtpAutofillConsentModuleEvents } from './ExpoOtpAutofillConsent.types';

class ExpoOtpAutofillConsentModule extends NativeModule<ExpoOtpAutofillConsentModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
}

export default registerWebModule(ExpoOtpAutofillConsentModule, 'ExpoOtpAutofillConsentModule');
