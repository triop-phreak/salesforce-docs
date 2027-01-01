---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e24f8f09d07be9073c34ba87e1520c3632fb9eee6e22be27c69e750e2131cd78
title: Advantages of Binary Upload Distribution Method and Binary Handoff Distribution Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_distribution_binary_adv.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_binary_adv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56621af0bc5ff7cb24102a7f9ee6e62dca9f4ef24be0f1c525b2065cea3f27b4
description: If your org is familiar with how the app stores work, the Binary Upload Distribution Method has many advantages for managing the release of your app on your end.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Advantages of Binary Upload Distribution Method and Binary Handoff Distribution Methods

If your org is familiar with how the app stores work, the Binary Upload Distribution Method has many advantages for managing the release of your app on your end.

The Binary Upload Distribution Method gives you the flexibility to take advantage of features offered by the app stores.

iOS

- Choose your own release schedule that aligns with your practices and processes.
- Localization support for store metadata.
- Staged release rollout for your app.
- Quick access to the latest improvements and features on the App Store.
- Upload up to 10 screenshots for your App Store listing.
- Publish your app in the correct app category in the App Store.
- Distribute your app on Macs with Apple Silicon. See [iPhone and iPad Apps on Apple Silicon Macs (Apple)](https://developer.apple.com/macos/iphone-and-ipad-apps/) for more information.
- Manage the last compatible version of your app. You can make the last compatible of your app available to users who don’t have a device that’s compatible with the latest version of your app.
- Unpublish your app at your own discretion.

Android

- Choose your own release schedule that aligns with your practices and processes.
- Localization support for store metadata.
- Pre-launch your app to identify any potential issues such as stability, performance, accessibility, and security. See [Pre-launch reports (Google)](https://play.google.com/console/about/pre-launchreports/) for more information.
- Staged release rollout for your app.
- Do a pre-registration of the app for specific user base. See [Pre-registration (Google)](https://play.google.com/console/about/pre-registration/) for more information.
- Perform different types of testing (open vs closed).
- Quick access to the latest improvements and features on the Play Store.
- Upload up to 8 screenshots for your Play Store listing.
- Unpublish your app at your own discretion.
- Manage when certain updates (not in the binary) go live in your app. See [Publishing overview (Google)](https://play.google.com/console/about/publishingoverview/) for more information.
- Target your app for specific mobile carrier (AT&T, Verizon, and so on).
- Take advantage of App Actions on using Actions on Google. See [App Actions overview (Google)](https://developers.google.com/assistant/app/overview) for more information.
- Exclude specific devices that you don’t want your app to support.
- Display links to your app in Google searches. See [App Indexing on Google Search (Google)](https://support.google.com/googleplay/android-developer/answer/6041489?hl=en) for more information.
- Create custom store listings to appeal to a specific audience. See [Create custom store listings to target specific countries (Google)](https://support.google.com/googleplay/android-developer/answer/9867158?hl=en) for more information.
- Run A/B tests on your store listing. See [Store listing experiments (Google)](https://play.google.com/console/about/store-listing-experiments/) for more information.

## Binary Handoff

The Binary Handoff distribution method offers an even greater level of control than Binary Upload. In addition to the advantages listed above, Binary Handoff gives your organization direct control over the app's signing identity. This is a critical requirement for companies whose security policies mandate that all application code signing is performed in-house using their own private keys. By re-signing the app yourself, you maintain end-to-end control over the cryptographic integrity and submission of your mobile app.