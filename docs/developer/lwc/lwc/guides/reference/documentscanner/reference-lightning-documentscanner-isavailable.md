---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e09f1e564a48d42cecbea95d1d4a0a17b09b1d8b75ee5a3bde023642135b954
title: isAvailable()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/documentscanner/reference-lightning-documentscanner-isavailable.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-documentscanner-isavailable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aac611442a9a498e8893691ac2f15e3583748787d8451f9c6b1af4b7f18d50b7
products:
  - Salesforce Platform
---
# `isAvailable()`

Use this function to determine whether DocumentScanner functionality is available.

## Syntax

```javascript
import { getDocumentScanner } from 'lightning/mobileCapabilities';
isAvailable(): Boolean
```

## Parameters

None.

## Returns

Returns `true` when used on a [supported device](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_documentscanner_compatibility.htm), and `false` otherwise.

## Usage

Use this function to disable or hide scan features on platforms where scanning isn’t supported. For example:

```javascript
handleGetScannerClick(event) {
    const myDocumentScanner = getDocumentScanner();
    if(myDocumentScanner.isAvailable()) {
        // Perform document scanning operations
    }
    else {
        // DocumentScanner not available, or consuming app hasn’t implemented it
        // Not running on a device with camera or OCR functionality, etc.
        // Handle with message, error, beep, and so on
    }
}
```
