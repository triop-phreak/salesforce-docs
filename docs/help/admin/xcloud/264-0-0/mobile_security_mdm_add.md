---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02f471b507c0c589b96ca51c3c0ccf93a7de87c0729f1ab3ac21b98c6b2e90cd
title: Additional Security Enhancements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_security_mdm_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mdm_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c44a7f5024c2088a3e29c1f3c1480f219acbd112d9994c9948362cd9bc35230f
description: You can add an extra layer of security for your iOS users by clearing the contents of their clipboard whenever the mobile app is in the background.
products:
  - Security
  - Mobile App
  - Cross Cloud
release: "264"
---
# Additional Security Enhancements

You can add an extra layer of security for your iOS users by clearing the contents of their clipboard whenever the mobile app is in the background.

Users may copy and paste sensitive data as a part of their day-to-day operations, and this enhancement ensures any data they copy onto their clipboards is cleared whenever they background the app.

## MDM Settings for More Security Enhancements

To clear the clipboards of your iOS users when the mobile app is in the background, you configure key-value pair assignments through your MDM suite.

Here’s the supported key:

   
| Key | Data Type | Platform | Description |
| --- | --- | --- | --- |
| `ClearClipboard​OnBackground` | Boolean | iOS | If true, the contents of the iOS clipboard are cleared when the mobile app is backgrounded. This prevents the user from accidentally copying and pasting sensitive data outside of the app. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mobile_security-264-0-0-production-enus/e6b1fb53-b546-4e0d-ad44-6b72e3053f83/images/icon_note.png)

Note If the mobile app stops working unexpectedly, the copied data can remain on the clipboard. The contents of the clipboard are cleared when the user starts and backgrounds the mobile app.

This security functionality is available for Android devices running OS 5.0 and greater, and that have Android for Work set up. Contact your MDM provider to configure this functionality for your Android users.