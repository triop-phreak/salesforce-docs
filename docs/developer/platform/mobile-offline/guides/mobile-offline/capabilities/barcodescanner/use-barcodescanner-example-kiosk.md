---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c374c85c5f84e4e8d1f6f908cbbe8b17754609cb5735a5ea823da42e3e224be
title: BarcodeScanner Example—Self-Service Kiosk (Legacy)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/barcodescanner/use-barcodescanner-example-kiosk.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-example-kiosk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 492a11d2e6f4f072a64ce64216e812e38bf461c60a10aa68164b2fa2f9c05549
products:
  - Mobile App
---



# BarcodeScanner Example—Self-Service Kiosk (Legacy)

Here’s a complete example of a Lightning web component with BarcodeScanner that could serve as a self-service kiosk.

**important:** We recommend using the modern `scan()` and `dismiss()` API functions in your LWC scanning code to streamline your development experience. The legacy API functions `beginCapture()`, `resumeCapture()`, and `endCapture()` are still available, but will be retired in a future release. See [Understand BarcodeScanner Modern and Legacy APIs](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_barcodescanner_scan_barcodes.htm) for additional details.

The HTML template provides the bare minimum for a scanning [user interface](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-intro.md). There’s an element to display the results of the scans, a bit of static help text, and a button to start scanning.

```html
<!-- barcodeScannerKiosk.html -->
<template>
  <div class="slds-text-align_center">
    <span class="slds-text-heading_large">BarcodeScanner: Multi-Scan</span>
  </div>

  <!-- After barcode are scanned, their values are displayed here: -->
  <template lwc:if="{scannedBarcodes}">
    <div
      class="slds-var-m-vertical_large slds-var-p-vertical_medium 
            slds-text-align_center slds-border_top slds-border_bottom"
    >
      Scanned barcode values are:
      <span class="slds-text-heading_small">{scannedBarcodesAsString}</span>
    </div>
  </template>

  <!-- Static help text -->
  <div class="slds-text-align_center slds-text-color_weak slds-m-vertical_large">
    Click <strong>Start a Scanning Session</strong> to open a barcode scanner camera view. Position
    a barcode in the scanner view to scan it.

    <p>Continue scanning items. Click ✖ when there are no more items to scan.</p>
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

  <!-- Custom UI for the scanner is defined here. We set display:none here because the scanner will show this. -->
  <div data-id="BarcodeScannerCustomUI" style="display: none;">
    <div>
      <h1 align="right">
        <a style="text-decoration: none;" href="nimbusbarcodescanner://dismiss">✖</a>
      </h1>
      <h2 align="center">Welcome, let's get you verified!</h2>
      <h3 align="center">
        Point the front side of your Health Card<br />at the camera on this device.
      </h3>
    </div>
  </div>
</template>
```

This example borrows heavily from the code sample in [BarcodeScanner Example—Continuous Scanning (Legacy)](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-example-continuous.md). The differences in this example provide all the basic elements needed for a self-service kiosk use case. It uses the front-facing camera for scanning, employs a continuous scanning lifecycle to minimize the need for user interaction, and even defines and uses a custom UI.

```javascript
// barcodeScannerKiosk.js
import { LightningElement, track } from "lwc";
import { ShowToastEvent } from "lightning/platformShowToastEvent";
import { getBarcodeScanner } from "lightning/mobileCapabilities";

export default class NimbusPluginBarcodeScannerCustomUI extends LightningElement {
  sessionScanner;
  @track scannedBarcodes;

  connectedCallback() {
    this.sessionScanner = getBarcodeScanner();
  }

  beginScanning() {
    // Reset scannedBarcodes before starting new scanning session
    this.scannedBarcodes = [];

    // Make sure BarcodeScanner is available before trying to use it
    if (this.sessionScanner != null && this.sessionScanner.isAvailable()) {
      let elem = this.template.querySelector("div[data-id=BarcodeScannerCustomUI]");
      let backgroundViewHTML =
        '<header><meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0"></header>';
      backgroundViewHTML += `<html><body>${elem.innerHTML}</body></html>`;

      // Specify the size of the scanner camera view, use of the front-facing camera, and pull in the custom UI defined above
      const scanningOptions = {
        barcodeTypes: [this.sessionScanner.barcodeTypes.QR],
        scannerSize: "XLARGE",
        cameraFacing: "FRONT",
        showSuccessCheckMark: true,
        presentWithAnimation: false,
        backgroundViewHTML: backgroundViewHTML,
      };

      this.sessionScanner
        .beginCapture(scanningOptions)
        .then((scannedBarcode) => {
          this.processScannedBarcode(scannedBarcode);
          this.continueScanning();
        })
        .catch((error) => {
          this.processError(error);
          this.sessionScanner.endCapture();
        });
    } else {
      console.log("BarcodeScanner unavailable. Non-mobile device?");
    }
  }

  async continueScanning() {
    // Pretend to do some work; see timing note below.
    await new Promise((resolve) => setTimeout(resolve, 1000));

    this.sessionScanner
      .resumeCapture()
      .then((scannedBarcode) => {
        this.processScannedBarcode(scannedBarcode);
        this.continueScanning();
      })
      .catch((error) => {
        this.processError(error);
        this.sessionScanner.endCapture();
      });
  }

  processScannedBarcode(barcode) {
    // Do something with the barcode scan value:
    // - look up a record
    // - create or update a record
    // - parse data and put values into a form
    // - and so on; this is YOUR code
    console.log(JSON.stringify(barcode));
    this.scannedBarcodes.push(barcode);
  }

  processError(error) {
    // Check to see if user ended scanning
    if (error.code == "USER_DISMISSED") {
      console.log("User terminated scanning session via Cancel.");
    } else {
      console.error(error);
    }
  }

  get scannedBarcodesAsString() {
    return this.scannedBarcodes
      .map((barcodeResult) => {
        return barcodeResult.value;
      })
      .join("\n\n");
  }
}
```

**note:** This example doesn’t process a scanned barcode in any meaningful way. As a result, the `processScannedBarcode()` function executes quickly—_too_ quickly. It can trigger a timing issue that causes the example to fail. To avoid the issue, we’ve inserted a one-second delay before starting the next scan. Real-world barcode processing typically takes long enough to avoid the issue. In that case, you can remove the line with the delay and the `async` keyword preceding the `continueScanning()` function.

See [Scan Multiple Barcodes (Legacy)](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-scan-multiple-barcodes.md) for an explanation of how `beginScanning()` and `continueScanning()` work together to create the continuous scanning cycle.

**See Also**

- [Create a Self-Service Kiosk Application](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-create-self-service-application.md)
- [Customize the BarcodeScanner User Interface](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-ui.md)
