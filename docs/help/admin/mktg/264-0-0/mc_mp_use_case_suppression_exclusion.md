---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83ed6f4de4b0219604989740fe8df53f5bb4a45c214fdf5db0b16b2e964b0b73
title: Use Exclusion Lists and Data Extensions Lists in MobilePush
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_use_case_suppression_exclusion.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_use_case_suppression_exclusion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d4b3dde8908c88fa213eed252cbdd4fa14feb28b2aae1c9d810d08a5d9f523f
description: To exclude certain subscribers from receiving push notifications from MobilePush, use an exclusion list.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Use Exclusion Lists and Data Extensions Lists in MobilePush

To exclude certain subscribers from receiving push notifications from MobilePush, use an exclusion list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note Suppression lists aren’t supported for MobilePush. Subscribers on a suppression list still receive notifications.

Use an existing list as an exclusion list when you send your push notification.

1. [Create a data extension called PushSendLogDE](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_push_sendlog.htm&language=en_US).
    
    To turn on the PushSendLog template in your account, contact your marketing admin.
2. Create a Platform field and a ContactKey or SubscriberKey field.
3. Create an exclusion data extension for subscribers that you want to exclude.
4. Link both of the data extensions by using [Data Designer](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_data_designer.htm&language=en_US) in Contact Builder.
    1. [Create an attribute group](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_create_an_attribute_group.htm&language=en_US).
    2. Click **Link Data Extensions** and select the PushSendLogDE.
    3. To complete the linking process, select ContactKey from Customer Data and SubscriberKey from PushSendLogDE and click **Save**.
    4. Repeat this process for the ExclusionDE.
    5. Insert this AMPscript into the PushSendLogDE or ExclusionDE at send time. `InsertData("ExclusionDE", "SubscriberID",SubscriberID, "trackingId", @guid, "messageId", internalMessageId, "deviceId", deviceId, "sendDate", NOW());`
    6. Create an exclusion list from this ExclusionDE, and drag it to the Exclusion List bucket. To apply exclusions at send time, refresh this list before every send. If you’re using automation, include the Refresh Activity before the Send Activity.