---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09c71f921d259db8c73f0096742b323d00d56681a17d3f72bf912a2d7a0d11f2
title: beginCapture(options) (Legacy)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/barcodescanner/reference-lightning-barcodescanner-begincapture.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-begincapture.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5f1133d8bf0b0d15c4ec11884a5def0000008b96e7eb501d6a0cb722cd47c4a
products:
  - Salesforce Platform
---
# `beginCapture(options)` (Legacy)

Use this function to start a new scanning session.

**note:** We recommend using the modern [`scan()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-scan.md) and [`dismiss()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-dismiss.md) APIs in your LWC’s scanning code to streamline your development experience. The legacy APIs `beginCapture()`, `resumeCapture()`, and `endCapture()` are still available, but will be retired in a future release.

## Syntax

```
import { getBarcodeScanner } from 'lightning/mobileCapabilities';
beginCapture(options: BarcodeScannerOptions): Promise<Object>
```

## Parameters

- `options`—(Required) A [`BarcodeScannerOptions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-data-types.md) object to configure the scanning session.

## Returns

A Promise object that resolves as a [`Barcode`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-data-types.md) with the scanned barcode details.

A rejected promise returns a [`BarcodeScannerFailure`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-data-types.md).

## Usage

This function allocates scanner resources. To release the resources when scanning is complete, pair it with `endCapture()`.

```javascript
myScanner
  .beginCapture(scanningOptions)
  .then((result) => {
    // Do something with the result of the scan
    console.log(result);
    this.scannedBarcode = result.value;
  })
  .catch((error) => {
    // Handle cancellation and scanning errors here
    console.error(error);
  })
  .finally(() => {
    myScanner.endCapture();
  });
```

When this function is called, a mobile OS scanning user interface is displayed on the mobile device. The user can point their camera at a barcode and wait for the barcode to be recognized.

- When a barcode is successfully scanned, the result is returned via a fulfilled promise. Handle successful results in a `then` clause.
- When a barcode scan fails, the error is returned via a rejected promise. Handle errors in a `catch` clause.
- When the user clicks the **Cancel** button during a scan, the promise is rejected with a [`BarcodeScannerFailure.code`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-data-types.md) value of `userDismissedScanner`.
- The mobile OS scanner interface remains displayed after a successful scan or an error. To close the scanner interface and return to your component’s interface, call `endCapture()`.
- Handle any final cleanup, such as calling `endCapture()`, in a `finally` clause.

**See Also**

- [BarcodeScanner Example—Single Scan (Legacy)](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_barcodescanner_example.htm)
- [endCapture() (Legacy)](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-endcapture.md)
