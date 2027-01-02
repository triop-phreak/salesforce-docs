---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ed87fbbfbbb8c8fed9a0220ea3ca5e9171ab06d960638d42218434d6b29a08f
title: Controlling the Status Bar in iOS 7 Hybrid Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/hybrid-status-bar-ios.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/hybrid-status-bar-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdcd0d7132195122b756322409d8da29100141df96c294f3b25a74f4f34063f6
products:
  - Mobile App
---
# Controlling the Status Bar in iOS 7 Hybrid Apps

In iOS 7 you can choose to show or hide the status bar, and you can control whether it overlays the web view. You use the Cordova status bar plug-in to configure these settings. By default, the status bar is shown and overlays the web view in Salesforce Mobile SDK 2.3 and later.

To hide the status bar, add the following keys to the application plist:

```xml
<key>UIStatusBarHidden</key>
<true/>
<key>UIViewControllerBasedStatusBarAppearance</key>
<false/>

```

For an example of a hidden status bar, see the AccountEditor sample app.

To control status bar appearance--overlaying, background color, translucency, and so on--add org.apache.cordova.statusbar to your app:

```nolang
cordova plugin add org.apache.cordova.statusbar
```

You control the appearance either from the `config.xml` file or from JavaScript. See [https://github.com/apache/cordova-plugin-statusbar](https://github.com/apache/cordova-plugin-statusbar/) for full instructions. For an example of a status bar that doesn’t overlay the web view, see the ContactExplorer sample app.

**See Also**

- [Hybrid Sample Apps](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/hybrid-samples.md)
