export type ExpoSmsEventPayload = {
  message: string;
};

export type ExpoOtpAutofillConsentModuleEvents = {
  onSmsReceived: (event: ExpoSmsEventPayload) => void;
  onSmsTimeout: (event: ExpoSmsEventPayload) => void;
};

