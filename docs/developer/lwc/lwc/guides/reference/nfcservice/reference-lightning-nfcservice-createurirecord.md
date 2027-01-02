---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a82d8d3512ad7d7c204799ffe48be65f1c7415bc5f98ff9d55c7d7ad88c7805
title: createUriRecord(payload)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/nfcservice/reference-lightning-nfcservice-createurirecord.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-createurirecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 601998da8b5be5d245ee1879f9ebdbdc639c2d6f75b5d97fa2d44aeef10b4fad
products:
  - Salesforce Platform
---
# `createUriRecord(payload)`

Given a URI string payload, this function creates a properly formatted `NFCRecord` to be written to an NFC tag.

## Syntax

```javascript
import { getNFCService } from 'lightning/mobileCapabilities';
createUriRecord(payload: String): Promise<Object>;
```

## Parameters

- payload–(Required) The URI to be converted to an NFC record.

## Returns

A Promise object that resolves to an `NFCRecord` object.

A rejected promise returns an `NFCServiceFailure`.

## Usage

Use this function to create and return an NFC record to use as a parameter for the `write()` function.

```javascript
myNFCService
  .createUriRecord(payload)
  .then((result) => {
    this.newNFCRecord = result;
  })
  .catch((error) => {
    console.error("Error code: " + error.code);
    console.error("Error message: " + error.message);
  });
```

- If an error occurs, the error is returned via a rejected promise. Handle errors in a `catch` clause.
- When the user cancels the operation, the promise is rejected with a `NFCServiceFailure.code` value of USER_DISMISSED.

**See Also**

- [NFCService Data Types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-data-types.md)
- [createTextRecord()](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-createtextrecord.md)
