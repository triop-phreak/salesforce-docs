---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9549b83d62d1eb6a14148470f75339bc37e0b66095e0e59a04bd75194743e5e
title: Add Mobile SDK Libraries to Your Project
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ios-new-native-manual-clone-sdk.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-new-native-manual-clone-sdk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb6617c554c2827e78ec5944f63f86fc330156e3d37e0c78c4769762af5f4889
products:
  - Mobile App
---
# Add Mobile SDK Libraries to Your Project

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Prerequisites

1.  [Create an Xcode Swift Project](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-new-native-manual-create-xcode-project.md)

## Add the Mobile SDK Swift Package

For general instructions on adding package dependencies to your app, see Apple’s documentation: [Adding package dependencies to your app](https://developer.apple.com/documentation/xcode/adding-package-dependencies-to-your-app).

To add the Mobile SDK Swift package, use these configurations in Xcode.

- Package repository URL: [https://github.com/forcedotcom/SalesforceMobileSDK-iOS-SPM](https://github.com/forcedotcom/SalesforceMobileSDK-iOS-SPM).
- Version: 11.0.1 (or any version thereafter).
