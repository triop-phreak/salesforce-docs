---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fda1316591f62013b7188befea5a50481fa2bfa7b5637a7908a634e5984b4ca3
title: Android Native APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/multiuser-android-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/multiuser-android-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee22bd64626f39607ddd412b2ae12a8357eb589ff66f400fa3a1d7523ea23b0f
products:
  - Mobile App
---
# Android Native APIs

Native classes in Mobile SDK for Android do most of the work for multi-user support. Your app makes a few simple calls and handles any data cached in memory. You also have the option of customizing the user switching activity.

To support user switching, Mobile SDK for Android defines native classes in the `com.salesforce.androidsdk.accounts`, `com.salesforce.androidsdk.ui`, and `com.salesforce.androidsdk.util` packages. Classes in the `com.salesforce.androidsdk.accounts` package include:

- `UserAccount`
- `UserAccountManager`

The `com.salesforce.androidsdk.ui` package contains the `AccountSwitcherActivity` class. You can extend this class to add advanced customizations to the account switcher activity.

The `com.salesforce.androidsdk.util` package contains the `UserSwitchReceiver` abstract class. You must implement this class if your app caches data other than tokens.

The following sections briefly describe these classes. For full API reference documentation, see [https://forcedotcom.github.io/SalesforceMobileSDK-Android/index.html](https://forcedotcom.github.io/SalesforceMobileSDK-Android/index.html).

## Multi-User Flow

For native Android apps, the `UserAccountManager.switchToUser()` Mobile SDK method launches the multi-user flow. Once your app calls this method, the Mobile SDK core handles the execution flow through all possible paths. The following diagram illustrates this flow.

![switchToUser() flow diagram](https://developer.salesforce.com/docs/media/multi_user_flow.png)
