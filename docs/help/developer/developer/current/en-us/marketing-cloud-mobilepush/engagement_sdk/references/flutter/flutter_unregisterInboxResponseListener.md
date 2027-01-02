---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eace47911ae38c37095168b9f9e31ba6cb5998d1d1cf811b3fdb15be084e08f4
title: unregisterInboxResponseListener
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/flutter/flutter_unregisterInboxResponseListener.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_unregisterInboxResponseListener.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f233e790855f4b8dcc767ec0fbf2b167f4e5f736316e664505caf9951944da0e
products:
  - Marketing Cloud Engagement
---
# unregisterInboxResponseListener

Unregisters a previously registered inbox response listener.

## Syntax

```dart
void unregisterInboxResponseListener(Function callback)
```

## Parameters

- `callback` (Function) - The callback function to unregister

## Returns

- `void` - No return value

## Example

```dart
void onInboxResponse(dynamic response) {
  print('Inbox response received: $response');
}

// Register the listener
SfmcSdk.registerInboxResponseListener(onInboxResponse);

// Later, unregister the listener
SfmcSdk.unregisterInboxResponseListener(onInboxResponse);
```

## Notes

- It's important to unregister listeners to prevent memory leaks.
- The callback function must be the same instance that was registered.

## Related Methods

- [registerInboxResponseListener()](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter_registerInboxResponseListener.md)
