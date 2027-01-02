---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fa88a9f9994cb900030d0ac20749278aa579cf1076cea4d0459b0a035d6252e
title: registerInboxResponseListener
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/flutter/flutter_registerInboxResponseListener.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_registerInboxResponseListener.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56e0dddecd0a528f8bb3c5dcca3e54c10f0414d7127041ee87b33ec919d00aed
products:
  - Marketing Cloud Engagement
---
# registerInboxResponseListener

Registers a callback function to listen for inbox response events.

## Syntax

```dart
void registerInboxResponseListener(Function callback)
```

## Parameters

- `callback` (Function) - The callback function to be called when inbox events occur

## Returns

- `void` - No return value

## Example

```dart
void onInboxResponse(dynamic response) {
  print('Inbox response received: $response');
}

SfmcSdk.registerInboxResponseListener(onInboxResponse);
```

## Notes

- The callback function will be invoked when inbox-related events occur.
- Make sure to unregister the listener when it's no longer needed to prevent memory leaks.

## Related Methods

- [unregisterInboxResponseListener()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_unregisterInboxResponseListener.md)
