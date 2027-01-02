---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 699746078d8413fe361273584ec7ba1f8a1f7bc119dfc95de4769885291774f9
title: isAvailable()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/nfcservice/reference-lightning-nfcservice-isavailable.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-isavailable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 248c4526578029d9221bfcceda0a9832b6ede22fcbaa3cd0c93324d331fdb6ce
products:
  - Salesforce Platform
---
# `isAvailable()`

Use this function to determine whether NFCService functionality is available.

## Syntax

```javascript
import { getNFCService } from 'lightning/mobileCapabilities';
isAvailable(): Boolean
```

## Parameters

None.

## Returns

Returns `true` when used on a [supported device](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_nfcservice_compatibility.htm), and `false` otherwise.

## Usage

Use this function to disable or hide NFC operations on platforms where interacting with NFCs isn’t supported. For example:

```javascript
handleGetNFCClick(event) {
    const myNFCService = getNFCService();
    if(myNFCService.isAvailable()) {
        // Perform NFC operations
    }
    else {
        // NFCService not available, or consuming app hasn’t implemented it
        // Not running on a device with NFC functionality, etc.
        // Handle with message, error, beep, and so on
    }
}
```
