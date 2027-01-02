---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1019748441d62acdd9a7028b9852220c8d56e7bfe10a1d5045b60b20143510e
title: Create an Xcode Swift Project
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ios-new-native-manual-create-xcode-project.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-new-native-manual-create-xcode-project.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db79a7267b81e4ecd9d270b73ecb51fef581f23947f057b47c60d691192c849a
products:
  - Mobile App
---
# Create an Xcode Swift Project

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Summary of Steps

In Xcode, create an **App** project that uses **Swift** language, the **SwiftUI** interface, and the **UIKit App Delegate** life cycle.

## Create an Empty Xcode Project—Details

1.  In Xcode, select **File** | **New** | **Project**. Or, from the Xcode Welcome screen, select **Create a new Xcode project**.
2.  On the iOS tab, select **App**, then click **Next**.
3.  Assign the following values:
    - **Product Name:** MyMobileSDKApp
    - **Team:** A team associated with your Apple Developer account
    - **Organization Identifier:** A reverse DNS name, such as `com.acme.apps`
    - **Interface:** **SwiftUI**
    - **Life Cycle:** **UIKit App Delegate** (This step is not included in Xcode 13 wizards.)
    - **Language:** **Swift**
4.  Accept defaults for **Use Core Data** and **Include Tests**, then click **Next**.
5.  Choose a directory for your project, then click **Create**.
6.  In Xcode, select a recent iPhone model as the active scheme and click **Run**. The app displays only a blank white screen with the words “Hello, world!”
7.  Click **Stop**.
