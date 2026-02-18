import { NativeModule, requireNativeModule } from 'expo';

import { ExpoOtpAutofillConsentModuleEvents } from './ExpoOtpAutofillConsent.types';

declare class ExpoOtpAutofillConsentModule extends NativeModule<ExpoOtpAutofillConsentModuleEvents> {
  startSmsUserConsent(senderPhoneNumber?: string): Promise<void>;
  removeSmsListener(): void;
}


// This call loads the native module object from the JSI.
export default requireNativeModule<ExpoOtpAutofillConsentModule>('ExpoOtpAutofillConsent');
