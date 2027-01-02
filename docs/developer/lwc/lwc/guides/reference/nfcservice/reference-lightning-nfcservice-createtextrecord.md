---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63aa93f1cb3377a1cefcd16cf6e99d6110eae53c8e48c5b398f22f8bf98926bc
title: createTextRecord(payload)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/nfcservice/reference-lightning-nfcservice-createtextrecord.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-createtextrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3342983def473942a3b63809be63cd5d03d5f1713024f042b34150fbf29c99f
products:
  - Salesforce Platform
---
# `createTextRecord(payload)`

Given a text payload, this function creates a properly formatted `NFCRecord` to be written to an NFC tag.

## Syntax

```javascript
import { getNFCService } from 'lightning/mobileCapabilities';
createTextRecord(payload: TextPayload): Promise<Object>;
```

## Parameters

- payload-(Required) A [TextPayload](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-data-types.md#textpayload) object, which contains the text to be converted to an NFC record. 


## Returns

A Promise object that resolves to an `NFCRecord` object.

A rejected promise returns an `NFCServiceFailure`.

## Usage

Use this function to create and return an NFC record to use as a parameter for the `write()` function.

```javascript
myNFCService
  .createTextRecord(payload)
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
- [createUriRecord()](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-createurirecord.md)
