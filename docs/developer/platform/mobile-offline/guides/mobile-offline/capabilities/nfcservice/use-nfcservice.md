---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: edca64b2220291c76ddcf049c348f998fcd9edc6cfe410aac139219b63c8facd
title: Interact with NFC Tags on a Mobile Device
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/nfcservice/use-nfcservice.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-nfcservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43e36457673a93614e17b215a2541a3e6f46dfd7bdeef881f96f8fc7218ba901
products:
  - Mobile App
---

# Interact with NFC Tags on a Mobile Device

A Lightning web component can use a device’s native NFC functionality to read, erase, and write to NFC tags. When an NFC operation is successful, the text data extracted from the NFC tag or a simple success message is returned to the Lightning web component that invoked it.

NFC operations are performed locally on the mobile device, and don't need a network connection. However, NFCService requires access to platform-specific APIs that are available only within compatible Salesforce mobile apps.

**important:** NFCService does not and cannot function when running in a web browser, whether on a desktop or mobile device.

- **[NFCService User Experience](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-nfcservice-intro.md)**


    Your component can deliver any user experience you desire, but there’s a common flow for any component that interacts with NFCs.

- **[Use the NFCService API](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-nfcservice-in-a-lightning-component.md)**


    To develop a Lightning web component capable of interacting with NFCs, use the NFCService API. 

- **[NFCService Example](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-nfcservice-example.md)**


    Here’s a basic example of a Lightning web component that uses NFCService to parse text data from an image.

- **[Compatibility and Requirements](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-nfcservice-compatibility.md)**


    NFCService is a JavaScript module that provides an API to Lightning web components to make mobile hardware and platform (operating system) features available in JavaScript. It **requires** access to device hardware and device platform APIs. This access is only available when NFCService runs within a compatible Salesforce mobile app. **It does not and cannot function when running in a standard web browser, whether the browser runs on a desktop or mobile device.**

- **[Considerations and Limitations](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-nfcservice-considerations.md)**


    Consider these guidelines and limitations when developing features that use the NFCService API.
