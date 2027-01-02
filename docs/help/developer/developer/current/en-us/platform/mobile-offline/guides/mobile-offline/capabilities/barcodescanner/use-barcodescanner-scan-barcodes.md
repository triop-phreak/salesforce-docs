---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c174c7568b2350d6eaf4c0717063f029907fcc669e0090b70c26e27b82a3c9e4
title: Understand BarcodeScanner Modern and Legacy APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/barcodescanner/use-barcodescanner-scan-barcodes.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-scan-barcodes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e656d95f37988273936daf275713aed764eb3167ecce97ea57a0f0812fb635a9
products:
  - Mobile App
---

# Understand BarcodeScanner Modern and Legacy APIs

In previous versions of BarcodeScanner, scanning a single barcode in a scanning session required a different programmatic approach than scanning several barcodes in a row without requiring user intervention after each scan. Now, BarcodeScanner has new APIs to streamline the development experience for these common use cases, and new capabilities to scan large quantities of barcodes more efficiently.

## Legacy APIs and Modern APIs

We use the terms legacy APIs and modern APIs here. Let’s clarify what they mean.

- **Legacy APIs** refer to the functions `beginCapture()`, `resumeCapture()`, and `endCapture()`
- **Modern APIs** refer to the functions `scan()` and `dismiss()`

The legacy APIs are supported, but will be retired in a future release–the modern APIs replace them fully. The legacy APIs support single scanning and continuous scanning modes, but not bulk scanning or multi-scanning.

The modern APIs are, as you’ve probably guessed, a newer addition to BarcodeScanner. They were created to simplify the development experience, and they support [all scanning modes](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-scanning-lifecycle.md), including bulk scanning and multi-scanning.

**note:** If you’re adding BarcodeScanner to your LWC for the first time, use the modern APIs. There’s no advantage to using the legacy APIs, and you’ll eventually have to switch to the modern APIs anyway, when the retirement of the legacy APIs becomes official.

If you have an existing LWC that uses the legacy APIs, we encourage you to update your code to use the modern APIs as soon as possible, so you can enjoy a more streamlined development experience and also have access to the new bulk scanning and multi-scanning capabilities.

The following table summarizes the relationships of the legacy APIs to the modern APIs replacing them:

|                   |             |                                                                |
| ----------------- | ----------- | -------------------------------------------------------------- |
| Legacy API        | Modern API  | Notes                                                          |
| `beginCapture()`  | `scan()`    | `scan()` replaces both `beginCapture()` and `resumeCapture()`. |
| `resumeCapture()` | `scan()`    |                                                                |
| `endCapture()`    | `dismiss()` |                                                                |

## Practical Differences Between `scan()` and `beginCapture()`

For the most part, the behavior of the modern APIs is identical to their legacy counterparts. One notable difference is how the returned promise is resolved in `scan()`, compared to `beginCapture()`.

In `beginCapture()`, the returned Promise resolves to **a single result**. In `scan()`, the returned Promise resolves to **an array of results**. Because bulk scanning and multi-scanning process multiple barcodes simultaneously, only the modern `scan()` API supports them.

**See Also**

- [_Lightning Web Components Developer Guide:_ BarcodeScanner API](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-barcodescanner.html)
- [Understand the BarcodeScanner Scanning Lifecycle](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-scanning-lifecycle.md)
- [Use the BarcodeScanner API](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-in-a-lightning-component.md)
