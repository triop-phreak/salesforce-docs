---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 479681a36eca658d6f24a200c09590ffece5a1b3b7eea07c5325cd307571512b
title: write(options)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/nfcservice/reference-lightning-nfcservice-write.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-write.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68d0eb718a87e86655b78080a50392da37275cad277b0ca004edfa34b8a31968
products:
  - Salesforce Platform
---
# `write(options)`

Write text to an NFC tag.

## Syntax

```javascript
import { getNFCService } from 'lightning/mobileCapabilities';
write(
  payloads: NFCRecord[],
  options?: NFCServiceOptions
): Promise<Object>;
```

## Parameters

- payloads–(Required) An array of `NFCRecord` objects containing the raw bytes to be written.
- options-An `NFCServiceOptions` object to configure the NFCService request.

## Returns

If successful, the OS returns a `Promise` object that resolves to null. If unsuccessful, the OS returns a `Promise` object that rejects to` NFCServiceFailure`.

## Usage

Use this function to write text to an NFC tag.

```javascript
myNFCService
  .write(payloads, options)
  .then(() => {
    console.log("Payload was written successfully!");
  })
  .catch((error) => {
    console.error("Error code: " + error.code);
    console.error("Error message: " + error.message);
  });
```

- If an error occurs, the error is returned via a rejected promise. Handle errors in a `catch` clause.
- When the user cancels the operation, the promise is rejected with a `NFCServiceFailure.code` value of USER_DISMISSED.

**note:** The caller is responsible for ensuring that the payload of the `NFCRecord` object is correctly formatted, per NFC specifications. To help with this, we’ve provided two helper functions, `createTextRecord()` and `createUriRecord()`. By using these functions, you can convert your text or URI payload to an NFC record first, and then pass those records to the `write()` method to be written to the tag.

**See Also**

- [NFCService Data Types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-data-types.md)
- [createTextRecord()](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-createtextrecord.md)
- [createUriRecord()](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-createurirecord.md)
