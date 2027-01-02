---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcf690ecd79eada76a4e5bec9138d31d120a16ab1c603a6f2d32287be0b96324
title: Compatibility and Requirements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/locationservice/use-locationservice-compatibility.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-locationservice-compatibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dbcee22dce4be18851a4467b80249db51bef0678e7bf502a86c72954e9cb6bb4
products:
  - Mobile App
---

# Compatibility and Requirements

LocationService is a JavaScript module that provides an API to Lightning web components to make mobile hardware and platform (operating system) features available in JavaScript. LocationService **requires** access to device hardware and device platform APIs. This access is only available when LocationService runs within a compatible Salesforce mobile app. **It does not and cannot function when running in a standard web browser, whether the browser runs on a desktop or mobile device.**

LocationService is available in Lightning apps distributed using:

- Salesforce Mobile app
- Mobile Publisher for Salesforce App
- Mobile Publisher for Experience Cloud
- Field Service Mobile app

LocationService is fully functional when used in a Lightning app or Lightning site run from one of these Salesforce apps on a compatible iOS or Android mobile device. See [Requirements for the Salesforce Mobile App](https://help.salesforce.com/articleView?id=salesforce_app_requirements.htm&type=5), [Requirements for Mobile Publisher for Salesforce App](https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_requirements.htm&type=5), [Field Service Mobile App Requirements](https://help.salesforce.com/s/articleView?id=service.mfs_requirements.htm&type=5), or the requirements page for your target mobile app, for specific device and operating system requirements.

LocationService is **not** fully functional when running on other devices, such as a desktop, or when running in a standard web browser, even on a mobile device. It **requires** one of the mobile apps listed above. The LocationService API is accessible in Lightning Experience on all devices, so your code won’t fail due to missing functions. However, when your app runs in a browser—desktop or mobile—it can use only LocationService constants and utility functions. Attempting to use location-specific features will fail.

LocationService only provides location data, in the form of geo-coordinates and some metadata. What you do with the location data is up to your component to parse, compare, and place in context—for example, to calculate distance, display on a map, and so on.
