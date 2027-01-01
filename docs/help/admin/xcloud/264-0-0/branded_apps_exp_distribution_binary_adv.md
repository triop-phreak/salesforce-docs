---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c21a8df531733be7c09e641cd975f7bcd4b37e09174da6c6bbd9205924f6bb88
title: Advantages of Binary Upload and Binary Handoff Distribution Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_exp_distribution_binary_adv.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_distribution_binary_adv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e40e549fc57f87be2a8444d5d988e3db7e22cbe3fcb86c387604eb68fdabf701
description: If your org is familiar with how the app stores work, the Binary Upload and Binary Handoff Distribution Methods have many advantages for managing the release of your app on your end.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Advantages of Binary Upload and Binary Handoff Distribution Methods

If your org is familiar with how the app stores work, the Binary Upload and Binary Handoff Distribution Methods have many advantages for managing the release of your app on your end.

## Binary Upload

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

Binary Handoff provides more control than Binary Upload for organizations with in-house Apple and Google expertise. Beyond the standard benefits, this method gives your organization direct control over the app’s signing identity. This is critical for companies with security policies requiring in-house code signing with private keys. By re-signing the app, you maintain end-to-end control over cryptographic integrity and mobile app submission.