---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7077ff5a60ccd2ece09b3355922d0cc8a4617a84dd4ddb8a045526c1eb743cfd
title: Compatibility and Requirements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/documentscanner/use-documentscanner-compatibility.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-documentscanner-compatibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8950b88826c24024e4739c192f2ca8b1acf82e7802ff5ef42fa2b06ed0a4344
products:
  - Mobile App
---

# Compatibility and Requirements

DocumentScanner is a JavaScript module that provides an API to Lightning web components to make mobile hardware and platform (operating system) features available in JavaScript. It **requires** access to device hardware and device platform APIs. This access is only available when DocumentScanner runs within a compatible Salesforce mobile app. **It does not and cannot function when running in a standard web browser, whether the browser runs on a desktop or mobile device.**

DocumentScanner is available in Lightning apps distributed using:

- Salesforce Mobile app
- Salesforce Field Service app

DocumentScanner is fully functional when used in a Lightning app or Lightning site that’s run from a compatible Salesforce mobile app on a compatible iOS or Android mobile device. See [Requirements for the Salesforce Mobile App](https://help.salesforce.com/articleView?id=salesforce_app_requirements.htm&type=5), or the requirements page for your target mobile app for specific device and operating system requirements.

DocumentScanner is **not** fully available when running on other devices, such as a desktop, or when running in a web browser, even on a mobile device. It **requires** one of the apps listed above. The DocumentScanner API is accessible in Lightning Experience on all devices, so your code won’t fail due to missing functions. However, when your app runs in a browser—desktop or mobile—it can use only DocumentScanner constants and utility functions. Attempting any document scanning operation will fail.
