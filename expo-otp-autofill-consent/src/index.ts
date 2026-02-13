import { EventEmitter, EventSubscription } from 'expo-modules-core';

// Reexport the native module. On web, it will be resolved to ExpoOtpAutofillConsentModule.web.ts
// and on native platforms to ExpoOtpAutofillConsentModule.ts
import ExpoOtpAutofillConsentModule from './ExpoOtpAutofillConsentModule';
export { default } from './ExpoOtpAutofillConsentModule';
export { default as ExpoOtpAutofillConsentView } from './ExpoOtpAutofillConsentView';
export * from './ExpoOtpAutofillConsent.types';

const emitter = new EventEmitter(ExpoOtpAutofillConsentModule);

export function addSmsListener(listener: (event: { message: string }) => void): EventSubscription {
  return emitter.addListener('onSmsReceived', listener);
}

export function addSmsTimeoutListener(listener: (event: { message: string }) => void): EventSubscription {
  return emitter.addListener('onSmsTimeout', listener);
}

export async function startSmsUserConsentAsync(senderPhoneNumber?: string): Promise<void> {
  return await ExpoOtpAutofillConsentModule.startSmsUserConsentAsync(senderPhoneNumber);
}

export function removeSmsListener(): void {
  return ExpoOtpAutofillConsentModule.removeSmsListener();
}
