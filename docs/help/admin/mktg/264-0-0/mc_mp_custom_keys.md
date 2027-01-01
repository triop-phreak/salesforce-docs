---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f206bf7ba542a22f8825957b560893a576f71a72837d61ce7d3904d0d5821f2e
title: MobilePush Custom Keys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_custom_keys.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_custom_keys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f06a104ad940db08748c91af46b03572efbb71e3ed52b07b460d52f98542b2dd
description: To add push notification metadata, such as tracking, to your app, you can use custom keys in MobilePush for Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# MobilePush Custom Keys

To add push notification metadata, such as tracking, to your app, you can use custom keys in MobilePush for Marketing Cloud Engagement.

You can also use custom keys to provide campaign and other tracking data to analytics tools. Another common use of custom keys is to append personalized information about the contact that the app developer can use to alter the app experience. For example, use AMPscript in the custom keys field to look up a user’s loyalty level and append metadata to the message. Custom keys can also be used to pass image URLs with the push notification to allow an app developer to build a carousel of images for a rich push notification.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note Your mobile app developer must implement custom keys before you can use them.

Once your app developer has implemented custom keys, ask your admin to enable them in your business unit.

1. In the app switcher, hover over your name and click **Setup**.
2. Search for MobilePush.
3. Select the app you want to edit.
4. Select Settings in the dropdown.
5. Under Optional Settings, enable Custom Keys.
6. Enable custom keys.
7. Add the keys for your app.
8. Work with your app developer to configure your custom keys.