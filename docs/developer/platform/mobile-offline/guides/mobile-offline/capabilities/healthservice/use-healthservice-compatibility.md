---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c972db9160aaa5643caea0e56fcf61f2023e3b35ededddbb2a560f8e924d79aa
title: Compatibility and Requirements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/healthservice/use-healthservice-compatibility.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-healthservice-compatibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1f54a975a15692de913f3d349a81e2b7bc0d25713da33e871b8406bb44f2be4
products:
  - Mobile App
---

# Compatibility and Requirements

HealthService is a JavaScript module that provides an API to Lightning web components to make mobile hardware and platform (operating system) features available in JavaScript. It **requires** access to device hardware and device platform APIs. This access is only available when HealthService runs within a compatible Salesforce mobile app. **It does not and cannot function when running in a standard web browser, whether the browser runs on a desktop or mobile device.**

HealthService is available in Lightning apps that are distributed using Mobile Publisher for Experience Cloud.

HealthService is fully functional when used in a Lightning app or Lightning site that’s run from a compatible Mobile Publisher for Experience Cloud mobile app on a compatible iOS or Android mobile device. On iOS, HealthService requires iOS 17 or later and reads and writes data through Apple HealthKit. On Android, HealthService reads and writes data through Android Health Connect, which the user must have installed. See [Requirements for Mobile Publisher for Experience Cloud](https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_requirements_commun.htm&type=5), or the requirements page for your target mobile app, for specific device and operating system requirements.

HealthService is **not** fully available when running on other devices, such as a desktop, or when running in a web browser, even on a mobile device. It **requires** the Mobile Publisher for Experience Cloud app. The HealthService API is accessible in Lightning Experience on all devices, so your code won’t fail due to missing functions. However, when your app runs in a browser—desktop or mobile—it can use only HealthService constants and utility functions. Any health data operation fails.

## Grant the Host App Access to the Health Store

The device’s health platform requires the host app to declare its intent to read and write health data before HealthService can access it.

- **iOS**: The host app must declare the HealthKit entitlement and provide the `NSHealthShareUsageDescription` and `NSHealthUpdateUsageDescription` strings in its `Info.plist` file.
- **Android**: The host app must declare the `android.permission.health.READ_WEIGHT` and `android.permission.health.WRITE_WEIGHT` permissions, and disclose its use of health data in its Google Play Console Health Data Safety form.
