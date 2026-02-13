import * as React from 'react';

import { ExpoOtpAutofillConsentViewProps } from './ExpoOtpAutofillConsent.types';

export default function ExpoOtpAutofillConsentView(props: ExpoOtpAutofillConsentViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
