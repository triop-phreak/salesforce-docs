---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 286fef2fe0e18d8ede0ecf684c934aad1baf7a0809c9f9f5bd76a3591f61ec49
title: read(options)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/nfcservice/reference-lightning-nfcservice-read.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-read.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 010ab772de434c72dcfcbbde0b331bd9d8d2bec80f4adcbdce4a67a525b95833
products:
  - Salesforce Platform
---
# `read(options)`

Reads an NFC tag and returns the data read from it.

## Syntax

```javascript
import { getNFCService } from 'lightning/mobileCapabilities';
read(options?: NFCServiceOptions): Promise<Object>;
```

## Parameters

- `options`—(Required) An [`NFCServiceOptions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-data-types.md#nfcserviceoptions) object to configure the NFCService request.

## Returns

A Promise object that resolves to an array containing a single [NFCMessage](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-data-types.md#nfcmessage) object.

A rejected promise returns a [`NFCServiceFailure`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-data-types.md#nfcservicefailure).

## Usage

Use this function to read data from an NFC tag.

```javascript
myNFCService
  .read(options)
  .then((readText) => {
    this.results.records.parsed.payload = readText;
  })
  .catch((error) => {
    this.readText = [];
    console.error("Error code: " + error.code);
    console.error("Error message: " + error.message);
  });
```

- The design pattern of returning an array containing a single `NFCMessage` object instead of just the `NFCMessage` object is intentional. It’s to make extensibility updates easier, in case future enhancements to NFCService include the ability to read multiple NFC tags.
- If an error occurs, the error is returned via a rejected promise. Handle errors in a `catch` clause.
- When the user cancels the operation, the promise is rejected with a `NFCServiceFailure.code` value of USER_DISMISSED.

**See Also**

- [NFCService Data Types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-data-types.md)
