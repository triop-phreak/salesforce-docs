---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbe24ee9ba7153a48f0da2c1c4e7547bf27faf4ddd1aff9b07d575e2856fe05b
title: Who Receives Your Push Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_who_receives_your_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_who_receives_your_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6933dd92b5a9864b618319f7fadb633b605c27cf67f2879440ac6a84b9d0f6da
description: Learn how MobilePush determines which devices to send to.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Who Receives Your Push Notification

Learn how MobilePush determines which devices to send to.

MobilePush uses a multiple-step process to determine who receives your message. The system sends to all devices for a contact in a filtered list, even if the devices don’t meet the filter criteria. Here is how it works:

- When you create a filtered list, MobilePush looks for and creates a list of the devices that satisfy the filters.
- Before it sends your message, MobilePush looks up the contact associated with each device that satisfied the filters. Each contact can own more than one device.
- MobilePush then sends your message to all the devices owned by each contact, whether or not their other devices satisfy the filters in your filtered list.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_example.png)

Example

1. You create a filtered list of devices that were created in Marketing Cloud Engagement on October 15, 2016. MobilePush finds a list of four devices that were created on October 15.
2. You create a message to send to this filtered list. Before sending, MobilePush changes the list of four devices into a list of the contacts who own them. In this example, these devices are owned by four contacts.
3. MobilePush changes the list again into all devices owned by the four contacts. If one of the contacts owns a second device, MobilePush sends the message to all five devices owned by the four contacts, even if all the devices were not created on October 15.

![who receives your message](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/mc_mp_who_receives_your_message.png)

- **[Set Contact Attributes and Tags on iOS and Android](https://developer.salesforce.com/docs/marketing/mobilepush/guide/set-contact-attributes-tags.html)**

#### See Also

- [Who Receives These MobilePush Messages?](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_who_receives_these_messages.htm&release=264.0.0&type=5 "If contacts in MobilePush meet certain conditions, they receive push notifications .=")
- [Restrict Data Processing for Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=xcloud.restriction_of_processing_marketing.htm&language=en_US)
- [Implement Tags in MobilePush](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_implementing_tags_in_your_mobilepush_account.htm&release=264.0.0&type=5 "To help better segment your contacts into more precise audiences, use tags in MobilePush.")