---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3bf8637939dc38da9fe62202ffbebc02c4519faef2fba5da0d4da68b76da7ad
title: Template Manifest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/android-templateapp-manifest.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-templateapp-manifest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5796df7260a9bd1cd9230772ed55b86c2d9a68eb8d8217923622b86e94fc5205
products:
  - Mobile App
---
# Template Manifest

A look at the `AndroidManifest.xml` file in the template project reveals the components required for Mobile SDK native Android apps. The only required component is the activity named “`.MainActivity`”. This component represents the first activity that is called after login. A class by this name is defined in the project.

Because any app created by forcedroid is based on a Mobile SDK template project, the `MainActivity` component is already included in its manifest. As with any Android app, you can add other components, such as custom activities or services, by editing the manifest in Android Studio.
