---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42bb95b30fd3e372b921a3d4c2d2023674b73e898bfa7a690c0be4b20b386d3c
title: resumeCapture() (Legacy)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/barcodescanner/reference-lightning-barcodescanner-resumecapture.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-resumecapture.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e7f74b9a04ec25dac2c2462ea8e636af84d5bc480646fe3d19af7a1b31705c6
products:
  - Salesforce Platform
---
# `resumeCapture()` (Legacy)

Use this function to continue a scanning session.

**note:** We recommend using the modern [`scan()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-scan.md) and [`dismiss()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-dismiss.md) APIs in your LWC’s scanning code to streamline your development experience. The legacy APIs `beginCapture()`, `resumeCapture()`, and `endCapture()` are still available, but will be retired in a future release.

## Syntax

```javascript
import { getBarcodeScanner } from 'lightning/mobileCapabilities';
resumeCapture(): Promise<Object>
```

## Parameters

None.

## Returns

A Promise object that resolves as a [`Barcode`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-data-types.md) with the scanned barcode details.

A rejected promise returns a [`BarcodeScannerFailure`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner-data-types.md).

## Usage

This function reuses an existing scanning session created by `beginCapture()`.

`resumeCapture()` behaves like `beginCapture()` in all other respects.

**See Also**

- [BarcodeScanner Example—Continuous Scanning (Legacy)](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_barcodescanner_example_continuous.htm)
- [Scan Multiple Barcodes (Legacy)](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_barcodescanner_scan_multiple_barcodes.htm)
