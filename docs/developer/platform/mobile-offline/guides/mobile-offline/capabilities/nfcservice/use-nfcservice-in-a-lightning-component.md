---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97eb1202fd10a2e84ffb5a838bedd114cbfc14cead47897596f91e5abc25578b
title: Use the NFCService API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/nfcservice/use-nfcservice-in-a-lightning-component.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-nfcservice-in-a-lightning-component.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 872f57c83e68ae283c8c82eeb93195e7d76aa8e3a76556ab51fd70cd1910ac03
products:
  - Mobile App
---

# Use the NFCService API

To develop a Lightning web component capable of interacting with NFCs, use the NFCService API.

1.  Import NFCService into your component definition to make the NFCService API functions available to your code.
2.  Test to make sure NFCService is available before you call NFC-related functions.
3.  Use the feature functions to perform NFC-related operations.

For complete API reference documentation of the NFCService API, see NFCService API in the Lightning Web Components Developer Guide.

## Add NFCService to a Lightning Web Component

In your component’s JavaScript file, import NFCService using the standard JavaScript `import` statement. Specifically, import the `getNFCService()` factory function from the `lightning/mobileCapabilities` module, like so:

```javascript
import { getNFCService } from "lightning/mobileCapabilities";
```

After it’s imported into your component, use the factory function to get an instance of NFCService. With your NFCService instance, use the utility functions and constants to verify availability. Then use NFC-related functions to perform the associated functionality.

## Test NFCService Availability

NFCService depends on physical device hardware and platform features. A component that uses NFCService renders without errors on a desktop computer or in a mobile browser, but NFC scanning functions fail. To avoid these errors, test if NFCService functionality is available before you use it.

```javascript
handleBeginNFCEventClick(event) {
    const myNFCService = getNFCService();
    if(myNFCService.isAvailable()) {
        // Perform NFC-related operations
    }
    else {
        // NFCService not available, or consuming app hasn’t implemented it
        // Not running on hardware with NFC capabilities
        // Handle with message, error, beep, and so on
    }
}

```

## Read an NFC Tag

Perform NFC read operations with `read()`. First, call the `read()` function, optionally passing in an `NFCServiceOptions` object as a parameter. Then, handle the result of the operation in any manner you wish.

For example:

```javascript
myNFCService
  .read(options)
  .then((result) => {
    // Do something with the result of the read operation
    console.log(result);
    this.readResult = result.value;
  })
  .catch((error) => {
    // Handle cancellation and read errors here
    console.error(error);
  });
```

## Erase an NFC Tag

Perform NFC erase operations with `erase()`. First, call the `erase()` function, optionally passing in an `NFCServiceOptions` object as a parameter. Then, handle the result of the operation in any manner you wish.

For example:

```javascript
myNFCService
  .erase(options)
  .then((successMessage) => {
    // Receive a success message following a successful erase operation
    console.log(successMessage);
  })
  .catch((error) => {
    // Handle cancellation and erase errors here
    console.error(error);
  });
```

**note:** The `erase()` function can only be performed on writable NFC tags. Attempting this function on a read-only NFC tag results in an error.

## Write to an NFC Tag

Perform NFC write operations with `write()`. First, call the `write()` function, optionally passing in an `NFCServiceOptions` object as a parameter. Then, handle the result of the operation in any manner you wish.

For example:

```javascript
myNFCService
  .write(options)
  .then((successMessage) => {
    // Receive a success message following a successful write operation
    console.log(successMessage);
  })
  .catch((error) => {
    // Handle cancellation and write errors here
    console.error(error);
  });
```

**note:** The `write()` function can only be performed on writable NFC tags. Attempting this function on a read-only NFC tag will result in an error.
