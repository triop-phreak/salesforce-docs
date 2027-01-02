---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 096c1c2a1c0e5ad41bd1ad10b757515a901e0bfec10627e8922d30a9832835e1
title: scan(options)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/barcodescanner/reference-lightning-barcodescanner-scan.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-scan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3073ccc430ef8833d2acf242367d951812cbbd4c79cac115b49dd7475fb620b5
products:
  - Salesforce Platform
---
# `scan(options)`

Use this function to start scanning barcodes.

## Syntax

```
import { getBarcodeScanner } from 'lightning/mobileCapabilities';
scan(options: BarcodeScannerOptions): Promise<Object>
```

## Parameters

- `options`—(Required) A [`BarcodeScannerOptions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-data-types.md) object to configure the scanning session.

## Returns

A Promise object that resolves as an array of [`Barcode`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-data-types.md) objects with the scanned barcode details.

A rejected promise returns a [`BarcodeScannerFailure`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-data-types.md).

## Usage

This function allocates scanner resources. To release the resources when scanning is complete, pair it with `dismiss()`.

```javascript
myScanner
  .scan(scanningOptions)
  .then((resultsArray) => {
    // Do something with the result of the scan
    for (let singleResult in resultsArray) {
      console.log(singleResult);
      this.scannedBarcodes.push(singleResult.value);
    }
  })
  .catch((error) => {
    // Handle cancellation and scanning errors here
    console.error(error);
  })
  .finally(() => {
    myScanner.dismiss();
  });
```

When this function is called, a mobile OS scanning user interface is displayed on the mobile device. The user can point their camera at a barcode and wait for the barcode to be recognized.

- When a barcode is successfully scanned, the result is returned via a fulfilled promise. Handle successful results in a `then` clause.
- When a barcode scan fails, the error is returned via a rejected promise. Handle errors in a `catch` clause.
- When the user clicks the **Cancel** button during a scan, the promise is rejected with a [`BarcodeScannerFailure.code`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-data-types.md) value of `userDismissedScanner`.
- The mobile OS scanner interface remains displayed after a successful scan or an error. To close the scanner interface and return to your component’s interface, call `dismiss()`.
- Handle any final cleanup, such as calling `dismiss()`, in a `finally` clause.

**See Also**

- [BarcodeScanner Example–Modern Scanning API](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_barcodescanner_example_modern.htm)
