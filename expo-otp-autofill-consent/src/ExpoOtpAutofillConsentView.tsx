import { requireNativeView } from 'expo';
import * as React from 'react';

import { ExpoOtpAutofillConsentViewProps } from './ExpoOtpAutofillConsent.types';

const NativeView: React.ComponentType<ExpoOtpAutofillConsentViewProps> =
  requireNativeView('ExpoOtpAutofillConsent');

export default function ExpoOtpAutofillConsentView(props: ExpoOtpAutofillConsentViewProps) {
  return <NativeView {...props} />;
}
