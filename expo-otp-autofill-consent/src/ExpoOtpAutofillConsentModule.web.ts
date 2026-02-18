import { registerWebModule, NativeModule } from 'expo';

// Mock implementation for web platform
class ExpoOtpAutofillConsentWebModule extends NativeModule {
  startSmsUserConsent(senderPhoneNumber?: string): Promise<void> {
    // Web implementation - SMS User Consent is not available on web
    return Promise.resolve();
  }

  removeSmsListener(): void {
    // No-op on web
  }
}

export default registerWebModule(ExpoOtpAutofillConsentWebModule, 'ExpoOtpAutofillConsentModule');
