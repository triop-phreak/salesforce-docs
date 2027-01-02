---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e65d1c52de6413467c46f8966c2eefce057127b37dcb6473709d1b17414413a6
title: BarcodeScanner Constants
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/barcodescanner/reference-lightning-barcodescanner-constants.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-constants.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b61be3322537c4d59014b4c3d9f19ddcad2d6ac6f73b84e2e6b33027afef845
products:
  - Salesforce Platform
---
# BarcodeScanner Constants

The `barcodeTypes` constant is available as a property on an instance of `BarcodeScanner`.

## `barcodeTypes`

An object enumerating the [barcode symbologies](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_barcodescanner_compatibility.htm) supported by `BarcodeScanner`.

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

## Usage

Use the `barcodeTypes` constant when creating a [`BarcodeScannerOptions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-data-types.md) object. Call [`beginCapture(options) (Legacy)`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-begincapture.md) with that object to start a scanning session.

```javascript
const myScanner = getBarcodeScanner();
const scanningOptions = {
  barcodeTypes: [
    // Add expected barcode types here
    // See Supported Barcode Types for list
    myScanner.barcodeTypes.QR,
  ],
};
```
