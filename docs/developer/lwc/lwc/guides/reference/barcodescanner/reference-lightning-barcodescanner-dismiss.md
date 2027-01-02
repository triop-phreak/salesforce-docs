---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b53ec578a9526fc62db58a598fa6a068071ac5e2aee408f332268ddcf20bf8f
title: dismiss()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/barcodescanner/reference-lightning-barcodescanner-dismiss.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-dismiss.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c482be964d748845280c4b5a2786ca8229955f0f70605f630a09f79c19b4587
products:
  - Salesforce Platform
---
# `dismiss()`

Use this function to end a scanning session, close the mobile OS scanning interface, and dispose of resources.

## Syntax

```javascript
import { getBarcodeScanner } from 'lightning/mobileCapabilities';
dismiss(): void
```

## Parameters

None.

## Returns

None.

## Usage

```javascript
myScanner
  .scan(scanningOptions)
  .then((result) => {
    console.log(result);
    this.scannedBarcode = result.value;
  })
  .catch((error) => {
    console.error(error);
  })
  .finally(() => {
    // Handle final cleanup
    myScanner.dismiss();
  });
```

After calling `dismiss()`, you can call `scan()` on an existing or new `BarcodeScanner` instance to start a new scanning session.
