---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dfe89ce3025e63dec013ef26c9eaa7fcf6157b00d1ef04d2798b1526f03ba179
title: scan(options)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/documentscanner/reference-lightning-documentscanner-scan.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-documentscanner-scan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f47ff163eb85a8638a3294aa39a0fa487af20f0ecba49cc2204235100efdb5de
products:
  - Salesforce Platform
---
# `scan(options)`

Use this function to start scanning a document.

## Syntax

```javascript
import { getDocumentScanner } from 'lightning/mobileCapabilities';
getEvents(options: DocumentScannerOptions): Promise<Object>;
```

## Parameters

- `options`—(Required) A [`DocumentScannerOptions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-documentscanner-data-types.md#documentscanneroptions) object to configure the scanning session.

## Returns

A Promise object that resolves to an array containing one or more [Document](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-documentscanner-data-types.md#document) objects.

A rejected promise returns a [`DocumentScannerFailure`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-documentscanner-data-types.md#documentscannerfailure).

## Usage

Use this function to scan a document and handle the results of the scan. 

```javascript
myDocumentScanner
.scan(options)
.then((results) => {
    // Do something with the result of the scan
    this.scannedText = results.value;
})
.catch((error) => {
    // Handle cancellation and scanning errors here
    this.results = [];
    console.error('Error code: ' + error.code); + 
    console.error('Error message: ' + error.message);
});
```

- The design pattern of returning an array containing a single `Document` object instead of just the Document object is intentional. This flexibility makes it easier to add future enhancements without causing existing code to break.
- If an error occurs, the error is returned via a rejected promise. Handle errors in a `catch` clause.
- When the user cancels a scan, the promise is rejected with a `DocumentScannerFailure.code` value of USER_DISMISSED.

**See Also**

- [DocumentScanner Data Types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-documentscanner-data-types.md)