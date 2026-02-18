import * as React from 'react';

import { ExpoPhoneNumberHintAutofillViewProps } from './ExpoPhoneNumberHintAutofill.types';

export default function ExpoPhoneNumberHintAutofillView(props: ExpoPhoneNumberHintAutofillViewProps) {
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
