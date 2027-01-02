---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 104641983ea940c16063630af337ed4c933942a0144ecb3162bb23031f956bda
title: Compatibility and Requirements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/geofencingservice/use-geofencingservice-compatibility.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-geofencingservice-compatibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48ca489193be06fb6c3202752282c168b3ea95d33317f4275a73181a549352fd
products:
  - Mobile App
---

# Compatibility and Requirements

GeofencingService is a JavaScript module that provides an API to Lightning web components to make mobile hardware and platform (operating system) features available in JavaScript. It **requires** access to device hardware and device platform APIs. This access is only available when GeofencingService runs within a compatible Salesforce mobile app. **It does not and cannot function when running in a standard web browser, whether the browser runs on a desktop or mobile device.**

GeofencingService is available in Lightning apps distributed using:

- Salesforce Field Service app

GeofencingService is fully functional when used in a Lightning app or Lightning site that’s run from a compatible Salesforce mobile app on a compatible iOS or Android mobile device. See [Field Service Mobile App Requirements](https://help.salesforce.com/s/articleView?id=service.mfs_requirements.htm&type=5), or the requirements page for your target mobile app for specific device and operating system requirements.

GeofencingService is **not** fully available when running on other devices, such as a desktop, or when running in a web browser, even on a mobile device. It **requires** one of the listed apps. The GeofencingService API is accessible in Lightning Experience on all devices, so your code won’t fail due to missing functions. However, when your app runs in a browser—desktop or mobile—it can use only GeofencingService constants and utility functions. Attempting any geofencing-related operation results in failure.
