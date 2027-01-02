---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cbac1c01dc52d714005adae7dbbb71cf6a7aeb5a89ef94b628d8a60e99e1498
title: Compatibility and Requirements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/barcodescanner/use-barcodescanner-compatibility.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-compatibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9191d34d43d6ca9aeac27e77d0da8c1731cacb34f4efbd050d0f6beeac751dd0
products:
  - Mobile App
---

# Compatibility and Requirements

BarcodeScanner is a JavaScript module that provides an API to Lightning web components to make mobile hardware and platform (operating system) features available in JavaScript. It **requires** access to device hardware and device platform APIs. This access is only available when BarcodeScanner runs within a compatible Salesforce mobile app. **It does not and cannot function when running in a web browser, whether the browser runs on a desktop or mobile device.**

BarcodeScanner is available in Lightning apps distributed using:

- Salesforce Mobile app
- Mobile Publisher for Salesforce App
- Mobile Publisher for Experience Cloud

**note:** The Field Service Mobile app provides an alternative implementation of BarcodeScanner. See [Scan Barcodes on a Mobile Device](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/fsl_dev_mobile_lwc_barcode_scanner.htm) in the _Field Service Developer Guide_ for details.

BarcodeScanner is fully functional when used in a Lightning app or Lightning site run from one of these Salesforce apps on a compatible iOS or Android mobile device. See [Requirements for the Salesforce Mobile App](https://help.salesforce.com/articleView?id=salesforce_app_requirements.htm&type=5), or the requirements page for your target mobile app, for specific device and operating system requirements.

BarcodeScanner is **not** fully functional when running on other devices, such as a desktop, or when running in a web browser, even on a mobile device. It **requires** one of the mobile apps listed above. The BarcodeScanner API is accessible in Lightning Experience on all devices, so your code won’t fail due to missing functions. However, when your app runs in a browser—desktop or mobile—it can use only BarcodeScanner constants and utility functions. Attempting any scanning operation will fail.

## Supported Barcode Types

BarcodeScanner can recognize the following [standard barcode symbologies](https://www.barcodefaq.com/barcode-match/). (References not affiliated with Salesforce.)

| Barcode Symbology Standard                                      | BarcodeScanner Type (`barcodeTypes`) |
| --------------------------------------------------------------- | ------------------------------------ |
| [Code 128](https://www.barcodefaq.com/1d/code-128/)             | `CODE_128`                           |
| [Code 39](https://www.barcodefaq.com/1d/code-39/)               | `CODE_39`                            |
| [Code 93](https://www.barcodefaq.com/barcode-match/)            | `CODE_93`                            |
| [Data Matrix](https://www.barcodefaq.com/2d/data-matrix/)       | `DATA_MATRIX`                        |
| [EAN-13 / GTIN-13](https://www.barcodefaq.com/1d/upc-ean/)      | `EAN_13`                             |
| [EAN-8 / GTIN-8](https://www.barcodefaq.com/1d/upc-ean/)        | `EAN_8`                              |
| [Interleaved 2 of 5](https://www.barcodefaq.com/barcode-match/) | `ITF`                                |
| [PDF417](https://www.barcodefaq.com/2d/pdf417/)                 | `PDF_417`                            |
| [QR-Code](https://www.barcodefaq.com/2d/qr-code/)               | `QR`                                 |
| [UPC-A / GTIN-12](https://www.barcodefaq.com/1d/upc-ean/)       | `UPC_A`                              |
| [UPC-E / GTIN-12](https://www.barcodefaq.com/1d/upc-ean/)       | `UPC_E`                              |

To access or compare barcode types in code, use the [`barcodeTypes`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-constants.html) constant.

BarcodeScanner doesn’t attempt to interpret the value found in a barcode. The contents of the barcode are decoded into a string value. It’s up to the controlling component or application to further parse and interpret the result and decide what to do with it. For more information about barcode standards and symbologies, see [Barcoding for Beginners](https://www.barcodefaq.com/barcoding-for-beginners/) (not affiliated with Salesforce).
