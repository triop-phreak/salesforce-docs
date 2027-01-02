---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ce9e8992f7e5d578c8d8766d4659b91e448394759bfa19c0aa644eca0673db2
title: Compatibility and Requirements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/contactsservice/use-contactsservice-compatibility.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-contactsservice-compatibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b14209b2edd6b05a9135c373c19b599b96e71f973a1ea0a9851cd1e7293ada3
products:
  - Mobile App
---

# Compatibility and Requirements

ContactsService is a JavaScript module that provides an API to Lightning web components to make mobile hardware and platform (operating system) features available in JavaScript. It **requires** access to device hardware and device platform APIs. This access is only available when ContactsService runs within a compatible Salesforce mobile app. **It does not and cannot function when running in a standard web browser, whether the browser runs on a desktop or mobile device.**

ContactsService is available in Lightning apps distributed using:

- Mobile Publisher for Salesforce App
- Mobile Publisher for Experience Cloud

ContactsService is fully functional when used in a Lightning app or Lightning site run from a compatible Salesforce mobile app on a compatible iOS or Android mobile device. See [Requirements for the Salesforce Mobile App](https://help.salesforce.com/articleView?id=salesforce_app_requirements.htm&type=5), [Requirements for Mobile Publisher for Salesforce App](https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_requirements.htm&type=5), or the requirements page for your target mobile app for specific device and operating system requirements.

ContactsService is **not** fully functional when running on other devices, such as a desktop, or when running in a web browser, even on a mobile device. It **requires** one of the mobile apps listed above. The ContactsService API is accessible in Lightning Experience on all devices, so your code won’t fail due to missing functions. However, when your app runs in a browser—desktop or mobile—it can use only ContactsService constants and utility functions. Attempting any contacts-related operation will fail.
