---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a32d23b964f5d202fabfe9c19258cfd7cffebc746a8feb833672e9b05df11ae6
title: Compatibility and Requirements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/biometricsservice/use-biometricsservice-compatibility.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-biometricsservice-compatibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c795a6db693eec9b15631b47c7c4577435227a6599a18ab656055d847d7561f3
products:
  - Mobile App
---

# Compatibility and Requirements

BiometricsService is a JavaScript module that provides an API to Lightning web components to make mobile hardware and platform (operating system) features available in JavaScript. It **requires** access to device hardware and device platform APIs. This access is only available when BiometricsService runs within a compatible Salesforce mobile app. **It does not and cannot function when running in a standard web browser, whether the browser runs on a desktop or mobile device.**

BiometricsService is available in Lightning apps distributed using:

- Salesforce Mobile app
- Mobile Publisher for Experience Cloud

BiometricsService is fully functional when used in a Lightning app or Lightning site that’s run from a compatible Salesforce mobile app on a compatible iOS or Android mobile device. See [Requirements for Mobile Publisher for Experience Cloud](https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_requirements_commun.htm&type=5), or the requirements page for your target mobile app for specific device and operating system requirements.

BiometricsServiceis **not** fully available when running on other devices, such as a desktop, or when running in a web browser, even on a mobile device. It **requires** one of the apps listed above. The BiometricsService API is accessible in Lightning Experience on all devices, so your code won’t fail due to missing functions. However, when your app runs in a browser—desktop or mobile—it can use only BiometricsService constants and utility functions. Attempting any biometrics related operation will fail.
