---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45ccb01b331b57ee2382b60eb0fe5e75a658d8749bc324272642a8329db7bc1f
title: Compatibility and Requirements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/nfcservice/use-nfcservice-compatibility.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-nfcservice-compatibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 199be9c29fba1adb84434df1d2e09a5c92ea9d0133af5d56081c36b11194a077
products:
  - Mobile App
---

# Compatibility and Requirements

NFCService is a JavaScript module that provides an API to Lightning web components to make mobile hardware and platform (operating system) features available in JavaScript. It **requires** access to device hardware and device platform APIs. This access is only available when NFCService runs within a compatible Salesforce mobile app. **It does not and cannot function when running in a standard web browser, whether the browser runs on a desktop or mobile device.**

NFCService is available in Lightning apps distributed using:

- Salesforce Mobile app
- Salesforce Field Service app

NFCService is fully functional when used in a Lightning app or Lightning site that’s run from a compatible Salesforce mobile app on a compatible iOS or Android mobile device. See [Requirements for the Salesforce Mobile App](https://help.salesforce.com/articleView?id=salesforce_app_requirements.htm&type=5), or the requirements page for your target mobile app for specific device and operating system requirements.

NFCService is **not** fully available when running on other devices, such as a desktop, or when running in a web browser, even on a mobile device. It **requires** one of the apps listed above. The NFCService API is accessible in Lightning Experience on all devices, so your code won’t fail due to missing functions. However, when your app runs in a browser—desktop or mobile—it can use only NFCService constants and utility functions. Attempting any NFC-related operation will fail.
