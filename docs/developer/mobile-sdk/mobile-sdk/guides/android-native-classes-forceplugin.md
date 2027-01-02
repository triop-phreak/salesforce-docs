---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37a17b1f33213decf67c447688a9541f64caed04b8772c481485f37db6edd9f7
title: ForcePlugin Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/android-native-classes-forceplugin.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-native-classes-forceplugin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3837496787dd89460a6d7404e3307fc4494cd51c6b84b72548188d588bcc585
products:
  - Mobile App
---
# ForcePlugin Class

All classes in the `com.salesforce.androidsdk.phonegap` package are intended for hybrid app support. Most of these classes implement Javascript plug-ins that access native code. The base class for these Mobile SDK plug-ins is `ForcePlugin`. If you require your own Javascript plug-in in a Mobile SDK app, extend `ForcePlugin`, and implement the abstract `execute()` function.

`ForcePlugin` extends `CordovaPlugin`, which works with the Javascript framework to let you create a Javascript module that can call into native functions. PhoneGap provides the bridge on both sides: you create a native plug-in with `CordovaPlugin` and then you create a Javascript file that mirrors it. Cordova calls the plug-in’s `execute()` function when a script calls one of the plug-in’s Javascript functions.
