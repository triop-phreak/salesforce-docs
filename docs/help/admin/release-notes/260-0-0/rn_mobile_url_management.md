---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e60999bcb033ce4803ae6da1456fb5845c382a566b20be4d73fa3fc2f50d9b6a
title: Experience a Consistent URL Handling Journey Across Platforms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_mobile_url_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_url_management.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4b16e18d4b33203d77ec5fa54d081fb3d12a008296f1f36c13624eb69c10e69
description: Branded apps now provide a more reliable and unified linking experience for users on both Android and iOS. We aligned URL handling logic to make sure that links, whether clicked during login or while navigating your site, behave consistently regardless of the platform.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Experience a Consistent URL Handling Journey Across Platforms

Branded apps now provide a more reliable and unified linking experience for users on both Android and iOS. We aligned URL handling logic to make sure that links, whether clicked during login or while navigating your site, behave consistently regardless of the platform.

**Where:** This change applies to Mobile Publisher for Experience Cloud apps. Setup for Mobile Publisher is available in Lightning Experience in Enterprise, Performance, and Unlimited editions.

**Why:** Previously, Android and iOS used different logic when deciding how to open a URL. For example, Android validated only the domain of a URL, whereas iOS validated both the domain and the specific Experience Cloud site path. This inconsistency often led to Android incorrectly treating links to external sites on the same domain as Experience Cloud site URLs, causing them to open incorrectly within the app.

Also, Android's handling of unconfigured login URLs sometimes caused failures during multi-factor authentication (MFA) because intermediate authentication URLs weren’t recognized. These updates bring Android in line with the reliable behavior of iOS to prevent these disruptions.

**How:** URL handling now follows a unified precedence model for all event triggers.

- Intercepted Login URLs: If a URL is intercepted during the login process and isn’t explicitly defined in **URL Management**, it now continues to open within the login page automatically. This makes sure that intermediate authentication steps, such as MFA, work without extra configuration.
- In-App interception: Any link clicked within the app that isn't configured in **URL Management** now defaults to opening within the app on both platforms.
- Improved Path Validation: Android now validates both the domain and the specific community path, matching the iOS standard. For example, in the URL https://capricornjuices.my.site.com/capricornjuices/s/, the domain is https://capricornjuices.my.site.com, and site path is capricornjuices/s/.