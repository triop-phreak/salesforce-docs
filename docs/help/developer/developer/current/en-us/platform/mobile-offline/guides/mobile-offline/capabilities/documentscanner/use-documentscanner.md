---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12efaf0f3062e22c824903bb36fdcba9c9a5eb065d8d8e908e920672c9c2da6e
title: Scan Documents on a Mobile Device
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/documentscanner/use-documentscanner.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-documentscanner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1164c3e00397b2e87ba9fa267282865a0d85a22ef2691a83e2b7808a5428c0e6
products:
  - Mobile App
---

# Scan Documents on a Mobile Device

A Lightning web component can use a device’s camera and optical character recognition (OCR) to scan documents. When a document is successfully scanned, text data extracted from the scanned document is returned to the Lightning web component that invoked it. DocumentScanner recognizes printed text and handwritten form factors. However, DocumentScanner provides the most accurate results when scanning printed text compared handwritten text, which varies on the legibility of handwritten characters.

DocumentScanner results are returned in two formats:

- A simple string of all recognized text, suitable for simple document capture.
- Structured text data aligned with the scanned image, suitable for interactive processing of document content.

Scanning is performed locally on the mobile device, and doesn't need a network connection. However, DocumentScanner requires access to APIs implemented in platform-native code that are available only within compatible Salesforce mobile apps.

**important:** DocumentScanner does not and cannot function when running in a web browser, whether on a desktop or mobile device.

- **[Use the DocumentScanner API](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-documentscanner-in-a-lightning-component.md)**


    To add document scanning features to a Lightning web component, use the DocumentScanner API.

- **[DocumentScanner Example](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-documentscanner-example.md)**


    Here’s an example of a Lightning web component that uses DocumentScanner to capture text data from an image.

- **[Compatibility and Requirements](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-documentscanner-compatibility.md)**


    DocumentScanner is a JavaScript module that provides an API to Lightning web components to make mobile hardware and platform (operating system) features available in JavaScript. It **requires** access to device hardware and device platform APIs. This access is only available when DocumentScanner runs within a compatible Salesforce mobile app. **It does not and cannot function when running in a standard web browser, whether the browser runs on a desktop or mobile device.**

- **[Considerations and Limitations](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-documentscanner-considerations.md)**


    Consider these guidelines and limitations when developing features that use the DocumentScanner API.
