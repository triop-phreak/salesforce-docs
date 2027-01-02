---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f79be61acfcd81646f3600d7bf3a166c44a4a7f7fce6538b26c674f8565d5aa
title: Change Log
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_changelog.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_changelog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7ab9f973829bada461dc6e0f0c7ed699ed7b0c6e21223cab7b914eb68343b09
products:
  - Marketing Cloud Engagement
---
# Change Log

This page lists the changes to the Mobile App Messaging SDK.

## Android

This section contains information about releases of the Mobile App Messaging SDK for Android, including version numbers, release dates, compatibility details, and key changes.

### Version 1.3.0

_Released November 6, 2026_

Version 1.3.0 of the Android SDK has been tested with Firebase Cloud Messaging version 25.0.1. The minimum compatible Android API version is 26. The SDK is compiled with Android API version 36 and depends on Java version 17 and Kotlin version 2.2.21.

Version 1.3.0 of the SDK includes:

- Mobile Inbox feature support.
- Support for pausing and resuming in-app messages and for setting the display timing of each message.
- Future support for custom keys on in-app message objects.
- Push notification support for channel, visibility, priority, and collapse key settings.
- Hardening of internal broadcast receivers with explicit host app validation, which guards against cross-app intent leakage on customized Android ROMs and in sandboxed app environments.
- Disk I/O optimizations that reduce Application Not Responding (ANR) errors.
- Performance improvements and bug fixes.

### Version 1.2.0

_Released August 26, 2026_

Version 1.2.0 of the Android SDK has been tested with Firebase Cloud Messaging version 25.0.1. The minimum compatible Android API version is 26. The SDK is compiled with Android API version 36 and depends on Java version 17 and Kotlin version 2.2.21.

- Performance improvements and bug fixes.

### Version 1.1.1

_Released June 10, 2026_

Version 1.1.0 of the Android SDK has been tested with Firebase Cloud Messaging version 25.0.1. The minimum compatible Android API version is 26. The SDK is compiled with Android API version 36 and depends on Java version 17, Koltin version 2.2.21.

- Performance improvements and bug fixes.
- Hardening against an ART verifier exception (VerifyError) that could crash apps running JaCoCo-instrumented builds. See [Google Issue Tracker](https://issuetracker.google.com/issues/247932119) and [Jacoco Issue](https://github.com/jacoco/jacoco/issues/1381).

### Version 1.1.0

_Released March 30, 2026_

Version 1.1.0 of the Android SDK has been tested with Firebase Cloud Messaging version 25.0.1. The minimum compatible Android API version is 26. The SDK is compiled with Android API version 36 and depends on Java version 17, Koltin version 2.2.21.

Version 1.1.0 of the SDK is a major release that includes:

- In-App Messaging feature module.
- Support for tracking Custom events defined in the Mobile App Messaging UI.
- Faster event sending from the SDK to the Mobile App Messaging Platform and support for real-time sending of high-priority events.
- Performance improvements and bug fixes.

### Version 1.0.0

_Released November 6, 2025_

Version 1.0.0 of the Android SDK has been tested with Firebase Cloud Messaging version 24.0.2. The minimum compatible Android API version is 26. The SDK is compiled with Android API version 36 and depends on Java version 17, Koltin version 1.9.22.

Version 1.0.0 is an initial release and includes support for:

- Mobile App Messaging in Marketing Cloud Next
- Basic and Advanced Push Notifications

## iOS

### Version 3.0.0

_Released November 6, 2026_

Version 3.0.0 of the SDK is a major release that introduces the Inbox feature module. The minimum compatible iOS API version is 12.

- Mobile Inbox support.
- Scheduling controls for in-app messages, including pause and resume.
- Support for provisional push notifications.
- App badge count that includes unread Inbox messages.
- Custom keys on Inbox and in-app messages.
- Performance improvements and bug fixes.
- SFMC module version 5.0.0 (compatible with this module version 3.0.0 and above).
- Extension SDK version 4.0.0 (compatible with this module version 3.0.0 and above).
- Push Feature module version 3.0.0 (compatible with this module version 3.0.0 and above).
- InAppMessaging Feature module version 2.0.0 (compatible with this module version 3.0.0 and above).
- Inbox Feature module version 1.0.0 (compatible with this module version 3.0.0 and above).

### Version 2.0.0

_Released March 31, 2026_

Version 2.0.0 of the SDK is a major release that introduces the In-App Messaging feature module. The minimum compatible iOS API version is 12.

- In-App Messaging feature support.
- Support for tracking Custom events defined in the Mobile App Messaging UI.
- Faster event sending from the SDK to the Mobile App Messaging Platform and support for real-time sending of high-priority events.
- Performance improvements and bug fixes.
- SFMC module version 4.0.0 (compatible with this module version 2.0.0 and above).
- Extension SDK version 3.0.0 (compatible with this module version 2.0.0 and above).
- Push Feature module version 2.0.0 (compatible with this module version 2.0.0 and above)
- InAppMessaging Feature module version 1.0.0 (compatible with this module version 2.0.0 and above)

### Version 1.0.2

_Released February 25, 2026_

- Bug fixes and performance improvements.

### Version 1.0.1

_Released December 18, 2025_

- Fixed SPM dependency error for v1.0.0.
- Changed arrow buttons for carousel.

### Version 1.0.0

_Released November 6, 2025_

Version 1.0.0 of the SDK is a major release that introduces a new unified SDK architecture. The minimum compatible iOS API version is 12.

- Initial release, which provides support for Mobile App Messaging in Marketing Cloud Next.
- Basic and Advanced Push Notifications.
- SFMCSDK version 3.0.0 (compatible with Mobile App Messaging SDK version 1.0.0 and above).
- Extension SDK version 2.0.0 (compatible with Mobile App Messaging SDK version 1.0.0 and above).
- Push Feature SDK version 1.0.0 (compatible with Mobile App Messaging SDK version 1.0.0 and above).
