---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e3962758419a66a1a5a09db777aa22e15b982d1f82f705c317b1f70c0244b13
title: Compatibility and Requirements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/appreviewservice/use-appreviewservice-compatibility.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-appreviewservice-compatibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9796a099fb0477fec8c9d9859a53a5a79ca3e28a9d58a50559980662c3acd7a
products:
  - Mobile App
---

# Compatibility and Requirements

AppReviewService is a JavaScript module that provides an API to Lightning web components to make mobile hardware and platform (operating system) features available in JavaScript. It **requires** access to device hardware and device platform APIs. This access is only available when AppReviewService runs within a compatible Salesforce mobile app. **It does not and cannot function when running in a standard web browser, whether the browser runs on a desktop or mobile device.**

AppReviewService is available in Lightning apps that are distributed using Mobile Publisher for Experience Cloud.

AppReviewService is fully functional when used in a Lightning app or Lightning site that’s run from a compatible Mobile Publisher for Experience Cloud mobile app on a compatible iOS or Android mobile device. See [Requirements for Mobile Publisher for Experience Cloud](https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_requirements_commun.htm&type=5), or the requirements page for your target mobile app for specific device and operating system requirements.

AppReviewService is **not** fully available when running on other devices, such as a desktop, or when running in a web browser, even on a mobile device. It **requires** the Mobile Publisher for Experience Cloud app. The AppReviewService API is accessible in Lightning Experience on all devices, so your code won’t fail due to missing functions. However, when your app runs in a browser—desktop or mobile—it can use only AppReviewService constants and utility functions. Attempting any app review-related operation will fail.
