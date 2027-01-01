---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f83a01adf2cceacdec46ae6f55e864cd15b4a05c40e57c27aa892d86ee55a41
title: Send Push Notifications with Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_use_mobilepush_with_journey_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_use_mobilepush_with_journey_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d83447c8a2d468bff1dbc8aaa715db742676f456e33b529342b71d94fdee36e
description: You can send push notifications and inbox messages in Journey Builder to create a sequence of messages, such as a welcome experience or an abandoned cart reminder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Send Push Notifications with Journey Builder

You can send push notifications and inbox messages in Journey Builder to create a sequence of messages, such as a welcome experience or an abandoned cart reminder.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_important.png)

Important Journey Builder push notifications are no longer created in MobilePush. Instead, [create your Journey Builder push notifications](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_configure_push_in_journey_builder.htm&language=en_US) without leaving Journey Builder.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note If the APNS certificate associated with your app is expired, you can't add messages for that app to activities until the certificate is updated. Update your certificate in the [iOS Provisioning Portal](https://idmsa.apple.com/IDMSWebAuth/login?appIdKey=891bd3417a7776362562d2197f89480a8547b108fd934911bcbea0110d07f757&path=%2Faccount%2F&rv=1) and upload the updated certificate in MobilePush Administration. If your app is provisioned with iOS and Android, sends to Android devices through apps with expired APNS certificates aren’t affected.

#### See Also

- [Create the Push Notification Activity in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_configure_push_in_journey_builder.htm&language=en_US)
- [Configure an Existing Content Builder Push Notification in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_configure_cb_push_in_jb.htm&language=en_US)
- [Create a Push Notification in Content Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_create_mobile_push.htm&language=en_US)
- [Activities Reference](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_activities_reference.htm&language=en_US)
- [Create and Send a Push Notification](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_outbound_message.htm&release=264.0.0&type=5 "Use the Outbound Message template in MobilePush to send a push message to mobile devices based on demographic attributes.")