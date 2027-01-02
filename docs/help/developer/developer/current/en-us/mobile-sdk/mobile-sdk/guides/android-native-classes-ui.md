---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 539978df91a076b8f1d189b2cb0feaff3457acd6cbab7d0b1c6a8d95def81508
title: UI Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/android-native-classes-ui.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-native-classes-ui.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e3d53f6df13cc7be137b60534bbde700589d6527a60d5ca8a3311abca333fd1
products:
  - Mobile App
---
# UI Classes

Activities in the `com.salesforce.androidsdk.ui` package represent the UI resources that are common to all Mobile SDK apps. You can style, skin, theme, or otherwise customize these resources through XML. If you override these resources, you’re responsible for maintaining them when Mobile SDK breaks compatibility. With the exceptions of `SalesforceActivity`, `SalesforceListActivity`, and `SalesforceExpandableListActivity`, do not override these activity classes with intentions of replacing the resources at runtime.
