---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad13d3d564c53e4d7dbf49f47e8dd1b434a5c275c969d7e1a6450dfd5543379e
title: Compatibility and Requirements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/paymentsservice/use-paymentsservice-compatibility.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-paymentsservice-compatibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b852d32de083222146ccdb4d2b5c0f5f9284d8072c664662f09e2a1034518cc1
products:
  - Mobile App
---

# Compatibility and Requirements

PaymentsService is a JavaScript module that provides an API to Lightning web components to make mobile hardware and platform (operating system) features available in JavaScript. It **requires** access to device hardware and device platform APIs. This access is only available when PaymentsService runs within a compatible Salesforce mobile app. **It does not and cannot function when running in a standard web browser, whether the browser runs on a desktop or mobile device.**

PaymentsService is available in Lightning apps distributed using:

- Salesforce Field Service app

PaymentsService is fully functional when used in a Lightning app or Lightning site that’s run from a compatible Salesforce mobile app on a compatible iOS or Android mobile device. See [Field Service Mobile App Requirements](https://help.salesforce.com/s/articleView?id=service.mfs_requirements.htm&type=5), or the requirements page for your target mobile app for specific device and operating system requirements.

PaymentsService is **not** fully available when running on other devices, such as a desktop, or when running in a web browser, even on a mobile device. It **requires** one of the listed apps. The PaymentsService API is accessible in Lightning Experience on all devices, so your code won’t fail due to missing functions. However, when your app runs in a browser—desktop or mobile—it can use only PaymentsService constants and utility functions. Attempting any payment-related operation results in failure.
