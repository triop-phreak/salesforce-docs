---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c057c5c6a9554419b15d66371d6b0284b7cd4b34b693ce1f5f2dd3e353628129
title: Create a Rich Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_create_rich_notification.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_create_rich_notification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5dc0a861c328fcd1d6314c1213d765cced903ed3bca3af070f6b3327bdaae996
description: Create rich notifications in MobilePush for Marketing Cloud Engagement. Rich notifications include images, video, or sound. If the device cannot load the image, video, or sound, the notification displays without the media. iOS devices must use iOS 10 or later to receive rich notifications. Apple and Google control rich notification dimensions and scaling.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Rich Notification

Create rich notifications in MobilePush for Marketing Cloud Engagement. Rich notifications include images, video, or sound. If the device cannot load the image, video, or sound, the notification displays without the media. iOS devices must use iOS 10 or later to receive rich notifications. Apple and Google control rich notification dimensions and scaling.

1. Create a new message in MobilePush.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)
    
    Note Rich media can be added to any template (Outbound, Location Entry, Location Exit, Beacon, or Inbox).
    
    - On the Define Content screen, enter the URL of the media in the iOS field for your iOS app and in the Android field for your Android app. The URL must include HTTPS.
    - Preview the media in the on-screen previewer.
2. Schedule, send, or activate the message.

#### See Also

- [Create and Send a Push Notification](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_outbound_message.htm&release=264.0.0&type=5 "Use the Outbound Message template in MobilePush to send a push message to mobile devices based on demographic attributes.")