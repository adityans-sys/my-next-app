import { requireNativeView } from 'expo';
import * as React from 'react';

import { ExpoPhoneNumberHintAutofillViewProps } from './ExpoPhoneNumberHintAutofill.types';

const NativeView: React.ComponentType<ExpoPhoneNumberHintAutofillViewProps> =
  requireNativeView('ExpoPhoneNumberHintAutofill');

export default function ExpoPhoneNumberHintAutofillView(props: ExpoPhoneNumberHintAutofillViewProps) {
  return <NativeView {...props} />;
}
