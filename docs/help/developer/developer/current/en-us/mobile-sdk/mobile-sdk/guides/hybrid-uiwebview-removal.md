---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03f2fd9de73ff6d82209689f49ae96fcbe3491dedfe7c9cc29e698859e24a5ec
title: Removing UIWebView from iOS Hybrid Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/hybrid-uiwebview-removal.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/hybrid-uiwebview-removal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8f4a9702fcc051c5578d5d21a30c6ed2d32b9bd9e23f022872faa76bdc790b3
products:
  - Mobile App
---
# Removing UIWebView from iOS Hybrid Apps

In 2018, Apple deprecated `UIWebView` in favor of `WKWebView`. The App Store recently announced a timeline for formally removing apps that still use `UIWebView`. To conform to these requirements, Mobile SDK has removed all its references to `UIWebView`.

Mobile SDK phased in the `UIWebView` replacement over three release cycles. However, when Mobile SDK 8.0 was being developed, Cordova—the underlying technology for Mobile SDK hybrid apps—still referenced `UIWebView` in its code base. With no means of removing these unused references, Mobile SDK 8.0 couldn’t satisfy the new App Store requirements.

Mobile SDK 8.1 adopts the new Cordova 5.1.1 release, which allows clients to “compile out” its `UIWebView` code. As a result, Mobile SDK 8.1 is ready for App Store submittals.

## Frequently Asked Questions

- What are the App Store deadlines?

  - :
    - **April 2020:** App Store stops accepting new iOS apps that contain references to `UIWebView`.
    - **December 2020:** App Store stops accepting updated iOS apps that contain references to `UIWebView`.

- Which apps are affected?

  - : This change affects Mobile SDK hybrid apps on iOS. It does not affect Mobile SDK hybrid apps on Android, Mobile SDK native apps, or Mobile SDK React Native apps.

- What actions do I need to take?

  - :

    - To submit **new** hybrid apps to the App Store: Upgrade to Mobile SDK 8.1 by April 2020.

    - To submit **updated** hybrid apps to the App Store: Upgrade to Mobile SDK 8.1 (or later) by December 2020.

    - For **all** hybrid apps:

      - Update any `UIWebView` references in custom code to `WKWebView`.
      - While updating to 8.1, apply code changes as needed where other APIs have been deprecated, removed, or replaced.

- What is UIWebView?

  - : `UIWebView` is a deprecated iOS user interface control in Apple’s UIKit framework. It loads HTML files and web content into an app view, rendering them as they would appear in a browser window. See [developer.apple.com/documentation/uikit/uiwebview](https://developer.apple.com/documentation/uikit/uiwebview).

## See Also

[Apple Developer News Release](https://developer.apple.com/news/?id=12232019b)
