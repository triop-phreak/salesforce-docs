---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cae0e082e30c07a4ec7ce291c9eb79e06397d03a26e2e35b1636a1c5d3203116
title: Testing with the SmartStore Inspector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/offline-inspector.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-inspector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 756c5727606bfeb9097a3910cbfaaa7b38514351b8708d177edccdb7cfcd4993
products:
  - Mobile App
---
# Testing with the SmartStore Inspector

Verifying SmartStore operations during testing can become a tedious and time-consuming effort. SmartStore Inspector comes to the rescue.

During testing, it’s helpful to see if your code is handling SmartStore data as you intended. The SmartStore Inspector provides a mobile UI class for that purpose. With the SmartStore Inspector you can:

- Examine soup metadata, such as soup names and index specs for any soup
- Clear a soup’s contents
- Perform Smart SQL queries

**note:** SmartStore Inspector is for testing and debugging only. If you add code references to SmartStore Inspector, be sure to remove them before you build the final version of your app.

As of Mobile SDK 6.0, you can access SmartStore Inspector in debug builds from the Dev Tools menu. This feature no longer requires you to add code to your app. See [Mobile SDK Tools for Developers](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/tools-intro.md).


 
