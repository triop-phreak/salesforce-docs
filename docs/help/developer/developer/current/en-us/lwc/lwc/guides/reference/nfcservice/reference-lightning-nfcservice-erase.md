---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aed194c2495d114086b2cd2a8aec0607f5f6cff46247049cdb063445a5a70e26
title: erase(options)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/nfcservice/reference-lightning-nfcservice-erase.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-erase.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b597dcdbd60e4d18213914b38dcf43c8e0271a2c611e3300b0232e09f88bc545
products:
  - Salesforce Platform
---
# `erase(options)`

Erase the contents of an NFC tag.

**warning:** Using `erase()` is an inherently dangerous action, as it allows data to be irreversibly deleted. Use caution when using this functionality in your component. At an absolute minimum, consider adding a confirmation window for your users that clearly states the outcome of the action, with an option for them to cancel if they wish.

**note:** The `erase()` function can only be performed on writable NFC tags. Attempting this function on a read-only NFC tag will result in an error.

## Syntax

```javascript
import { getNFCService } from 'lightning/mobileCapabilities';
erase(options?: NFCServiceOptions): Promise<Object>;
```

## Parameters

- `options`—(Required) An [`NFCServiceOptions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-nfcservice-data-types.md#nfcserviceoptions) object to configure the NFCService request.

## Returns

If successful, the OS returns a `Promise` object that resolves to null. If unsuccessful, the OS returns a `Promise` object that rejects to `NFCServiceFailure`.

## Usage

Use this function to erase data from an NFC tag.

```javascript
myNFCService
  .erase(options)
  .then(() => {
    console.log("Data erased successfully!");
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
