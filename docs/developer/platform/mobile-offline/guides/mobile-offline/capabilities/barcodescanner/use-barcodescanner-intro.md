---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da0d44c553d411abea25b8067ad8852d399b20d101aec086e859d22e4b2d0dbc
title: Barcode Scanning User Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/barcodescanner/use-barcodescanner-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a49863be6448c5d7bd866a5255bb0840a4c33b1ddb5a292f10c9302da65051f3
products:
  - Mobile App
---

# Barcode Scanning User Experience

Your component can deliver any user experience you desire, but there’s a common flow for any component that can scan a barcode.

1.  A Lightning web component displays a button (or other user interface control) to start a scan.

    ![Lightning web component with a Scan an Item button](https://developer.salesforce.com/media/mobile-offline/barcode_scanning_step_1.png)

2.  When the button is pressed, BarcodeScanner invokes the mobile device’s user interface for the camera and barcode scanning function. When the camera detects a valid barcode, it displays a bounding box around the barcode, reads the data from the barcode, and returns the result to the Lightning web component that invoked it.

    ![Lightning web component scanning a barcode](https://developer.salesforce.com/media/mobile-offline/barcodescanner_standard_ui.png)

3.  The Lightning web component displays or otherwise processes the results of the scan.

    ![Lightning web component displaying data read from the barcode](https://developer.salesforce.com/media/mobile-offline/barcode_scanning_step_3.png)
