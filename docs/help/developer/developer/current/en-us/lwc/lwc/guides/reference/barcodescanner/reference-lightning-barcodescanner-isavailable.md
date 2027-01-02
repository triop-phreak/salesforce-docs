---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c69414ab870731c81d9e245fd738e5a8d76c55574330c902c4885d309dde20d
title: isAvailable()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/barcodescanner/reference-lightning-barcodescanner-isavailable.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-isavailable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fff50e9fb531e0a88ad7cdf8690fb46eaabd73b933127e91702631d7b7071f0
products:
  - Salesforce Platform
---
# `isAvailable()`

Use this function to determine whether scanner functionality is available.

## Syntax

```
import { getBarcodeScanner } from 'lightning/mobileCapabilities';
isAvailable(): Boolean
```

## Parameters

None.

## Returns

Returns `true` when used on a [supported device](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_barcodescanner_compatibility.htm), and `false` otherwise.

## Usage

Use this function to disable or hide scan features on platforms where scanning isn’t supported. For example:

```javascript
handleBeginScanClick(event) {
  const myScanner = getBarcodeScanner();
  if(myScanner.isAvailable()) {
    // Perform scanning operations
  }
  else {
    // Scanner not available
    // Not running on hardware with a scanner, or some other context error
    // Handle with message, error, beep, and so on
  }
}
```

This function is also useful to avoid entering complicated logic surrounding scanning when it’s guaranteed to fail. However, it isn’t _required_ to check before attempting a scan. Either way, your code should handle errors such as attempting a scan on an unsupported device.
