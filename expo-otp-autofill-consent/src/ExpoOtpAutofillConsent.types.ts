import type { StyleProp, ViewStyle } from 'react-native';

export type OnLoadEventPayload = {
  url: string;
};

export type ExpoOtpAutofillConsentModuleEvents = {
  onChange: (params: ChangeEventPayload) => void;
  onSmsReceived: (event: { message: string }) => void;
  onSmsTimeout: (event: { message: string }) => void;
};

export type ChangeEventPayload = {
  value: string;
};

export type ExpoOtpAutofillConsentViewProps = {
  url: string;
  onLoad: (event: { nativeEvent: OnLoadEventPayload }) => void;
  style?: StyleProp<ViewStyle>;
};
