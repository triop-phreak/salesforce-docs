---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3961f0ea86fe299d6eaf7f75c7ce798c534fe9e674efc481afcb38a23ddba77a
title: endCapture() (Legacy)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/barcodescanner/reference-lightning-barcodescanner-endcapture.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-endcapture.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f0a02cc28c467106692b7fdab418702614a83c13df314be5c66d8e79a3d6234
products:
  - Salesforce Platform
---
# `endCapture()` (Legacy)

Use this function to end a scanning session, close the mobile OS scanning interface, and dispose of resources.

**note:** We recommend using the modern [`scan()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-scan.md) and [`dismiss()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-dismiss.md) APIs in your LWC’s scanning code to streamline your development experience. The legacy APIs `beginCapture()`, `resumeCapture()`, and `endCapture()` are still available, but will be retired in a future release.

## Syntax

```javascript
import { getBarcodeScanner } from 'lightning/mobileCapabilities';
endCapture(): void
```

## Parameters

None.

## Returns

None.

## Usage

```javascript
myScanner
  .beginCapture(scanningOptions)
  .then((result) => {
    console.log(result);
    this.scannedBarcode = result.value;
  })
  .catch((error) => {
    console.error(error);
  })
  .finally(() => {
    // Handle final cleanup
    myScanner.endCapture();
  });
```

After calling `endCapture()`, you can call `beginCapture()` on an existing or new `BarcodeScanner` instance to start a new scanning session.

**See Also**

- [BarcodeScanner Example—Single Scan (Legacy)](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_barcodescanner_example.htm)
- [beginCapture(options) (Legacy)](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-begincapture.md)
