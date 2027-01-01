---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd663202710e9f39c50fc0c6a009d8da7ed3fd37da00bdb07aa023b274923b60
title: Sign In Successfully on Android Using Advanced Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mobile_android_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_android_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9a0e34810c33a1f727a2966a7b92ed8e26e2c3cfb1386c95dc4623c6ae1dd82
description: Users on Mobile Publisher for Android can now successfully initiate a new sign-in when their org uses Advanced Authentication with a mixed-case scheme in its redirect URI. Previously, the login page did not appear on Mobile Publisher 264.010 for Android, though iOS was unaffected.
products:
  - Cross Cloud
release: "264"
---
# Sign In Successfully on Android Using Advanced Authentication

Users on Mobile Publisher for Android can now successfully initiate a new sign-in when their org uses Advanced Authentication with a mixed-case scheme in its redirect URI. Previously, the login page did not appear on Mobile Publisher 264.010 for Android, though iOS was unaffected.

**Where:** This change applies to Mobile Publisher for Android in version 264.011 and later.

**Why:** In version 264.010, mixed-case redirect URI schemes prevented the sign-in flow from launching. If you use Advanced Authentication, skip version 264.010 and upgrade directly to 264.011.