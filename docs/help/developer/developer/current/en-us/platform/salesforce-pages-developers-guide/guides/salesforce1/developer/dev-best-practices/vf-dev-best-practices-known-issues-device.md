---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 016f4fe623cb0eb617acf00c2d8fd5240efe68bf6d25dc1275293a3c9a40fdfa
title: Device Sensor Issues
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/salesforce1/developer/dev-best-practices/vf-dev-best-practices-known-issues-device.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-known-issues-device.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4440fdb0d66d9ab84067b84cd87c776dbe098993627c6e981c98f4bca9cc8e4d
products:
  - Salesforce Platform
---

# Device Sensor Issues

Device sensor issues include problems with the mobile device’s camera, microphone, and geolocation.

|Issue|Solution|
|-----|--------|
|The mobile device’s camera doesn’t work in child browser windows for input fields. Instead, users see a black screen. This issue is probably a bug with Apple's `SFSafariViewController`, which is used for child browser windows. This issue is exclusive to Salesforce for iOS.|Open the Salesforce in the Safari mobile browser by tapping the Safari icon in the lower right corner of the child browser window in the Salesforce mobile app.|

