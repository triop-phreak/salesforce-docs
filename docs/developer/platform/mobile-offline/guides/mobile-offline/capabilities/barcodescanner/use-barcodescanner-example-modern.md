---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab81e3858d0f7bbb83391b0a1313bff15477c223d7ca0000b3f0bd2e956fa528
title: BarcodeScanner Example–Modern Scanning API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/barcodescanner/use-barcodescanner-example-modern.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-example-modern.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00a70b30277bf36dbc1f5e9e6c276feb37713fc3815392729f81127915036bec
products:
  - Mobile App
---

# BarcodeScanner Example–Modern Scanning API

Here’s a complete example of a Lightning web component that uses BarcodeScanner to scan multiple barcodes simultaneously and process them in a batch after scanning is completed.

The HTML template provides a minimal scanning user interface. There’s an element to display the results of the scans in a list view, a bit of static help text, and a button to start scanning.

```html
<!-- barcodeScannerMultiScan.html -->
<template>
  <div class="slds-text-align_center">
    <span class="slds-text-heading_large">BarcodeScanner: Multi-Scan</span>
  </div>

  <!-- Static help text -->
  <div class="slds-text-color_weak slds-m-vertical_large slds-m-horizontal_medium">
    <p>
      Tap <strong>Start a Scanning Session</strong> to open a barcode scanner camera view. Position
      barcodes in the scanner view to scan them.
    </p>
    <p>Continue scanning items. Tap Done when you are done scanning.</p>
  </div>

  <!-- Scan button, always enabled -->
  <div class="slds-align_absolute-center slds-m-vertical_large">
    <lightning-button
      variant="brand"
      class="slds-var-m-left_x-small"
      icon-name="utility:scan"
      label="Start a Scanning Session"
      title="Start scanning barcodes, until there are no more barcodes to scan"
      onclick="{beginScanning}"
    ></lightning-button>
  </div>

  <!-- After barcodes are scanned, their values are displayed here: -->
  <template lwc:if="{scannedBarcodes}">
    <div
      class="slds-var-m-vertical_large slds-var-p-vertical_medium slds-border_top slds-border_bottom"
    >
      <p>Scanned barcode values are:</p>
      <pre>{scannedBarcodesAsString}</pre>
    </div>
  </template>
</template>
```

This example displays all the values of successful scans in a list view. It’s a streamlined example, emphasizing the scanning lifecycle of the modern scanning APIs.

```javascript
// barcodeScannerMultiScan.js
import { LightningElement, track } from "lwc";
import { getBarcodeScanner } from "lightning/mobileCapabilities";

export default class BarcodeScannerContinuousDocDemo extends LightningElement {
  barcodeScanner;
  @track scannedBarcodes;

  connectedCallback() {
    this.barcodeScanner = getBarcodeScanner();
  }

  beginScanning() {
    // Set your configuration options, including bulk and multi-scanning if desired, in this scanningOptions object
    const scanningOptions = {
      barcodeTypes: [this.barcodeScanner.barcodeTypes.QR],
      scannerSize: "FULLSCREEN",
      cameraFacing: "BACK",
      showSuccessCheckMark: true,
      enableBulkScan: true,
      enableMultiScan: true,
    };

    // Make sure BarcodeScanner is available before trying to use it
    if (this.barcodeScanner != null && this.barcodeScanner.isAvailable()) {
      // Reset scannedBarcodes before starting new scanning session
      this.scannedBarcodes = [];

      // Start scanning barcodes
      this.barcodeScanner
        .scan(scanningOptions)
        .then((results) => {
          this.processScannedBarcodes(results);
        })
        .catch((error) => {
          this.processError(error);
        })
        .finally(() => {
          this.barcodeScanner.dismiss();
        });
    } else {
      console.log("BarcodeScanner unavailable. Non-mobile device?");
    }
  }

  processScannedBarcodes(barcodes) {
    // Do something with the barcode scan value:
    // - look up a record
    // - create or update a record
    // - parse data and put values into a form
    // - and so on; this is YOUR code
    console.log(JSON.stringify(barcodes));
    this.scannedBarcodes = this.scannedBarcodes.concat(barcodes);
  }

  processError(error) {
    // Check to see if user ended scanning
    if (error.code == "USER_DISMISSED") {
      console.log("User terminated scanning session.");
    } else {
      console.error(error);
    }
  }

  get scannedBarcodesAsString() {
    return this.scannedBarcodes.map((barcode) => barcode.value).join("\n");
  }
}
```

**See Also**

- [Use the BarcodeScanner API](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-in-a-lightning-component.md)
