---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01ee47418b81603bba21c5c72711d205b26139804bf45dd09168abb97550464b
title: Use the BarcodeScanner API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/barcodescanner/use-barcodescanner-in-a-lightning-component.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-in-a-lightning-component.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 638ea530f283dd22fc5a924093609dd2843bed40ebe958264e8bde74e3ace965
products:
  - Mobile App
---



# Use the BarcodeScanner API

To develop a Lightning component with barcode scanning features, use the BarcodeScanner API.

1.  Import BarcodeScanner into your component definition to make the BarcodeScanner API functions available to your code.
2.  Test to make sure BarcodeScanner is available before you call scanning lifecycle functions.
3.  Use the scanning lifecycle functions to start, continue, and stop scanning.

**important:** We recommend using the modern `scan()` and `dismiss()` API functions in your LWC scanning code to streamline your development experience. The legacy API functions `beginCapture()`, `resumeCapture()`, and `endCapture()` are still available, but will be retired in a future release. See [Understand BarcodeScanner Modern and Legacy APIs](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_barcodescanner_scan_barcodes.htm) for additional details.

## Add BarcodeScanner to a Lightning Web Component

In your component’s JavaScript file, import BarcodeScanner using the standard JavaScript `import` statement. Specifically, import the `getBarcodeScanner()` factory function from the `lightning/mobileCapabilities` module, like so:

```javascript
import { getBarcodeScanner } from "lightning/mobileCapabilities";
```

After it’s imported into your component, use the factory function to get an instance of BarcodeScanner. With your BarcodeScanner instance, use the utility functions and constants to verify scanner availability and to configure scans. Use the scanning lifecycle functions to perform scanning operations.

## Test BarcodeScanner Availability

BarcodeScanner depends on physical device hardware and platform features. A component that uses BarcodeScanner renders without errors on a desktop computer, but scanning functions fail. To avoid these errors, test if BarcodeScanner functionality is available before you use it.

```javascript
handleBeginScanClick(event) {
    const myScanner = getBarcodeScanner();
    if(myScanner.isAvailable()) {
        // Perform scanning operations
    }
    else {
        // Scanner not available
        // Not running on hardware with a scanner
        // Handle with message, error, beep, and so on
    }
}
```

## Scan a Barcode

Scanning with BarcodeScanner is simple using the scanning lifecycle functions.

1.  Start a scan with `scan(options)`.
2.  Handle the result of the scan, which is returned in the form of a promise.
3.  End the scan with `dismiss()`.

See `[scan(options)](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-scan.html)` for more details of how to handle scan results, handle errors, and so on.
For example:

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

- **[Understand BarcodeScanner Modern and Legacy APIs](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-scan-barcodes.md)**


    In previous versions of BarcodeScanner, scanning a single barcode in a scanning session required a different programmatic approach than scanning several barcodes in a row without requiring user intervention after each scan. Now, BarcodeScanner has new APIs to streamline the development experience for these common use cases, and new capabilities to scan large quantities of barcodes more efficiently.

- **[Understand the BarcodeScanner Scanning Lifecycle](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-scanning-lifecycle.md)**


    BarcodeScanner has four distinct scanning modes, each appropriate for different use cases.

**See Also**

- [_Lightning Web Components Developer Guide:_ BarcodeScanner API](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner.html)
- [BarcodeScanner Example–Modern Scanning API](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-example-modern.md)
- [BarcodeScanner Example—Single Scan (Legacy)](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-example.md)
