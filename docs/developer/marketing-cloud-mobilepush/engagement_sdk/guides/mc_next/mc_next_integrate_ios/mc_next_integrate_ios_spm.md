---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29aa0d0abd0d2416eb306313287c63a352887ab83bed3a7c253b423014c90b36
title: Add the SDK Dependencies by using Swift Package Manager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_integrate_ios/mc_next_integrate_ios_spm.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_spm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eee46c09a65da8f88c4f6428adbc664d581367e39432961eb879550a14ef8ee3
products:
  - Marketing Cloud Engagement
---
# Add the SDK Dependencies by using Swift Package Manager

To add the Mobile App Messaging, In-App Messaging, Inbox, and Push Messaging modules to your app as dependencies, use Swift Package Manager (SPM).

1. In your Xcode project, go to the **Package Dependencies** tab of your project’s settings.

   ![The Xcode project settings page with the Package Dependencies tab highlighted](https://developer.salesforce.com/media/quickstart/ios-spm-add-dependancy.png)

2. Add a package by clicking the plus sign (**+**).
3. Search for [Mobile App Messaging](https://github.com/salesforce-marketingcloud/mam-core-sdk-ios.git), [In-App Messaging](https://github.com/salesforce-marketingcloud/iam-feature-sdk-ios.git), [Inbox](https://github.com/salesforce-marketingcloud/inbox-feature-sdk-ios.git), and [Push Messaging](https://github.com/salesforce-marketingcloud/push-feature-sdk-ios.git) modules.

   ![The Swift Package Manager screen with the mam-core-sdk-ios package highlighted](https://developer.salesforce.com/media/quickstart/ios-spm-search-mam-inbox-dependency.png)

4. Select the packages to include them in your app.

   ![A list of package products in Swift Package Manager for the mam-core-sdk-ios package](https://developer.salesforce.com/media/quickstart/ios-spm-select-mam-dependency.png)

After you add the dependencies, [configure the SDK](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_configure.md).
