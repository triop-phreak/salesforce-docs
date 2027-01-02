---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56e3dcbd6d9f6d46fba8f3e12127b03785995b0545dd110e9cdcc4ab3e643d95
title: BarcodeScanner Example—Single Scan (Legacy)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/barcodescanner/use-barcodescanner-example.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6ddd370847e7da990e7f46fcfab4acc900f7733b25f3943d7d35900353f3374
products:
  - Mobile App
---



# BarcodeScanner Example—Single Scan (Legacy)

Here’s a minimal but complete example of a Lightning web component that uses BarcodeScanner to recognize a barcode.

**important:** We recommend using the modern `scan()` and `dismiss()` API functions in your LWC scanning code to streamline your development experience. The legacy API functions `beginCapture()`, `resumeCapture()`, and `endCapture()` are still available, but will be retired in a future release. See [Understand BarcodeScanner Modern and Legacy APIs](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_barcodescanner_scan_barcodes.htm) for additional details.

The HTML template provides the bare minimum for a scanning [user interface](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-intro.md). There’s an element to display the results of a scan, a bit of static help text, and a button to start a scan. The only thing mildly interesting is the use of the `disabled` attribute to disable the scan button when not on a mobile device. This attribute is set based on the results of `isAvailable()` when the component is initialized.

```html
<!-- barcodeScannerExample.html -->
<template>
  <div class="slds-text-align_center">
    <span class="slds-text-heading_large">BarcodeScanner: Single Scan</span>
  </div>

  <!-- After a barcode is successfully scanned, 
         its value is displayed here: -->
  <template lwc:if="{scannedBarcode}">
    <div
      class="slds-var-m-vertical_large slds-var-p-vertical_medium 
             slds-text-align_center slds-border_top slds-border_bottom"
    >
      Scanned barcode value is:
      <span class="slds-text-heading_small">{scannedBarcode}</span>
    </div>
  </template>

  <!-- Static help text -->
  <div class="slds-text-align_center slds-text-color_weak slds-m-vertical_large">
    Click <strong>Scan Barcode</strong> to open a barcode scanner camera view. Position a barcode in
    the scanner view to scan it.
  </div>

  <!-- The click-to-scan button;
         Disabled if BarcodeScanner isn't available -->
  <div class="slds-align_absolute-center slds-m-vertical_large">
    <lightning-button
      variant="brand"
      class="slds-var-m-left_x-small"
      disabled="{scanButtonDisabled}"
      icon-name="utility:scan"
      label="Scan Barcode"
      title="Open a camera view and look for a barcode to scan"
      onclick="{handleBeginScanClick}"
    >
    </lightning-button>
  </div>
</template>
```

This simple example displays the decoded value of a successful scan. It also displays a toast-style message based on the results of the scan. Each phase of the scanning lifecycle writes a console message.

```javascript
// barcodeScannerExample.js
import { LightningElement } from "lwc";
import { ShowToastEvent } from "lightning/platformShowToastEvent";
import { getBarcodeScanner } from "lightning/mobileCapabilities";

export default class BarcodeScannerExample extends LightningElement {
  myScanner;
  scanButtonDisabled = false;
  scannedBarcode = "";

  // When component is initialized, detect whether to enable Scan button
  connectedCallback() {
    this.myScanner = getBarcodeScanner();
    if (this.myScanner == null || !this.myScanner.isAvailable()) {
      this.scanButtonDisabled = true;
    }
  }

  handleBeginScanClick(event) {
    // Reset scannedBarcode to empty string before starting new scan
    this.scannedBarcode = "";

    // Make sure BarcodeScanner is available before trying to use it
    // Note: We _also_ disable the Scan button if there's no BarcodeScanner
    if (this.myScanner != null && this.myScanner.isAvailable()) {
      const scanningOptions = {
        barcodeTypes: [this.myScanner.barcodeTypes.QR],
        instructionText: "Scan a QR Code",
        successText: "Scanning complete.",
      };
      this.myScanner
        .beginCapture(scanningOptions)
        .then((result) => {
          console.log(result);

          // Do something with the barcode scan value:
          // - look up a record
          // - create or update a record
          // - parse data and put values into a form
          // - and so on; this is YOUR code
          // Here, we just display the scanned value in the UI
          this.scannedBarcode = result.value;
          this.dispatchEvent(
            new ShowToastEvent({
              title: "Successful Scan",
              message: "Barcode scanned successfully.",
              variant: "success",
            }),
          );
        })
        .catch((error) => {
          // Handle cancellation and unexpected errors here
          console.error(error);

          if (error.code == "USER_DISMISSED") {
            // User clicked Cancel
            this.dispatchEvent(
              new ShowToastEvent({
                title: "Scanning Cancelled",
                message: "You cancelled the scanning session.",
                mode: "sticky",
              }),
            );
          } else {
            // Inform the user we ran into something unexpected
            this.dispatchEvent(
              new ShowToastEvent({
                title: "Barcode Scanner Error",
                message: "There was a problem scanning the barcode: " + error.message,
                variant: "error",
                mode: "sticky",
              }),
            );
          }
        })
        .finally(() => {
          console.log("#finally");

          // Clean up by ending capture,
          // whether we completed successfully or had an error
          this.myScanner.endCapture();
        });
    } else {
      // BarcodeScanner is not available
      // Not running on hardware with a camera, or some other context issue
      console.log("Scan Barcode button should be disabled and unclickable.");
      console.log("Somehow it got clicked: ");
      console.log(event);

      // Let user know they need to use a mobile phone with a camera
      this.dispatchEvent(
        new ShowToastEvent({
          title: "Barcode Scanner Is Not Available",
          message: "Try again from the Salesforce app on a mobile device.",
          variant: "error",
        }),
      );
    }
  }
}
```

**See Also**

- [BarcodeScanner Example–Modern Scanning API](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-example-modern.md)
- [Use the BarcodeScanner API](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-in-a-lightning-component.md)
