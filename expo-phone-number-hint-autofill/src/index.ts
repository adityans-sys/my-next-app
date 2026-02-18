// Reexport the native module. On web, it will be resolved to ExpoPhoneNumberHintAutofillModule.web.ts
// and on native platforms to ExpoPhoneNumberHintAutofillModule.ts
export { default } from './ExpoPhoneNumberHintAutofillModule';
export { default as ExpoPhoneNumberHintAutofillView } from './ExpoPhoneNumberHintAutofillView';
export * from  './ExpoPhoneNumberHintAutofill.types';
