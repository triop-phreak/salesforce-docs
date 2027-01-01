---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbdd3cf2009eca97386841f9bf9dc416d8a59f68ec77db316b1eaee340f00765
title: Updates to the iOS Mobile Client
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_all_updates_ios.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_all_updates_ios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a70cb51d088e73dc1a1e1438b04ad2e651622764a990787787669f1f75492d0a
description: See all the updates made to the iOS Mobile client, starting with the Summer '25 release.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Updates to the iOS Mobile Client

See all the updates made to the iOS Mobile client, starting with the Summer '25 release.

## Version 264.010

Updated Mobile Platform (Salesforce Mobile SDK 14)

This release moves the app to Salesforce Mobile SDK 14. It refreshes the security and sign in foundation the app is built on. The change you will notice is a higher minimum operating system on each platform.

Requirement of iOS 18 or Later

The app now requires iOS 18 or later. Devices running iOS 17 or earlier cannot install or update to this version and will stay on their current app version.

## Version 264.000

Agentforce in Publisher

Agentforce in your branded Publisher app has moved from Beta to Generally Available. This release adds guest access, deeper branding, and better link handling in the chat:

- **Guest mode**: The native Agentforce experience now works for guest users. Visitors who are not signed in get the same native experience as signed-in users.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)
    
    Note Guest access and guest push notifications are off by default. Review your Agentforce configuration before you enable guest sessions in production.
- **Push notifications for guests**: Guest users can allow push notifications and get a push when the agent replies, the same way signed-in users do.
- **Remote branding and customization**: The chat now picks up your branding and matches your org, so the agent experience looks like the rest of your app.
- **Links open correctly in chat**: Links in the agent's replies now open correctly inside the chat.

Right-to-Left Language Support

The app now supports right-to-left layouts across tab bar titles, system permissions and alerts, and Security SDK screens, so these languages read correctly throughout the app.

Privacy and Security

Screenshot and screen-recording prevention: The app can block screenshots and screen recording on sensitive screens, including the login page where users enter credentials. Blocked content shows up blank, so nothing is captured.

App Switcher Privacy Cover

When users send the app to the background, a cover screen hides the content in the app switcher, so sensitive information is not visible in the preview.

## Version 262.000

Faster, More Stable Apps

- Rebuilt the flow that loads your site at launch for a more reliable start. App startup now behaves the same way on iOS and Android.
- The app now waits up to 45 seconds for your site to load at launch. If it takes longer, the app moves on instead of leaving users waiting.

Overall Improvements

- Tapping a deep link now opens the correct tab when the app launches from closed, matching how it already worked when the app was already open.
- Embedded screen flows on linked Experience Cloud site pages no longer get cut off.
- Fixed crashes tied to the floating action button during app launch.

## Version 260.010

Overall Improvements

- Added support for enhanced CSRF tokens to improve authentication security.
- Mobile Publisher iOS apps are now built using Xcode 26.

## Version 260.000

Access Near Field Communication (NFC) Capabilities on Mobile Publisher Apps

Give users of Mobile Publisher apps the ability to use near field communication (NFC) to streamline workflows. NFC technology enables the device to read, erase, and write to tags natively.

See [the release note](https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_nfc.htm&release=260&type=5&language=en_US).

Experience a Consistent URL Handling Journey Across Platforms

Branded apps now provide a more reliable and unified linking experience for users on both Android and iOS. We aligned URL handling logic to make sure that links, whether clicked during login or while navigating your site, behave consistently regardless of the platform.

See [the release note](https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_url_management.htm&release=260&type=5&language=en_US).

## Version 258.000

Overall Improvements

- Performance and quality improvements
- Bug fixes

## Version 256.000

View Mobile Content in Landscape Mode

Landscape mode is now supported in Mobile Publisher, making it easier to view and interact with your content. This feature is available on all form factors and devices, so you can use it on your phone, tablet, or desktop.

See [the release note](https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_publisher_landscape.htm&release=256&type=5&language=en_US).

Align Mobile Publisher Release Numbering with Salesforce

Mobile Publisher is transitioning to align with the Salesforce major release numbering scheme. This change aligns Mobile Publisher apps with the well-supported core release cadence at Salesforce.

See [the release note](https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_publisher_release_numbering.htm&release=256&type=5&language=en_US).

Other Changes

We also made minor bug fixes and performance improvements, including adding a back button on the login page.

See [the release note](https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_other_changes.htm&language=en_US).