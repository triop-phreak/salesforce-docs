---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35c877d44fb3111c552bcf6eb177463ce55a879c967ccab90041318694275ed5
title: Implement Tags in MobilePush
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_implementing_tags_in_your_mobilepush_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_implementing_tags_in_your_mobilepush_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2521cb2460d66ea799da756f0043e7a606e93cc4b03eb8639408c2ddb835132b
description: To help better segment your contacts into more precise audiences, use tags in MobilePush.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Implement Tags in MobilePush

To help better segment your contacts into more precise audiences, use tags in MobilePush.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_important.png)

Important The tag limit per device is 100.

Tags hold additional information about your subscribers and how they use your app. You can assign values to contacts interested in hiking, fashion, or sports.

For example, Northern Trail Outfitters (NTO) can create their app to assign tags to a contact record based on a preferences section. That section can ask the contact to indicate their interest in several different topics, such as hiking, boating, or fishing. After the app assigns those values to a contact record, NTO can use those values when creating filtered lists.

Ensure that your app developer includes the proper tag terms in your app via the Journey Builder for Apps SDK.

- **[Create a Filtered List Using Tags](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_create_a_filtered_list_using_tags.htm&release=264.0.0&type=5)**  
    Select which tag values to filter a list by when you create a filtered list in MobilePush, just like you select attributes or data extension values. For example, select the tag hiking to send hiking-related messages to contacts. You can combine tags to send messages to combined groups of contacts. For example, send the same message to fishing and boating audiences who could be interested in the same content.
- **[Send Message Using Tags Via API](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_send_message_using_tags_via_api.htm&release=264.0.0&type=5)**  
    After you implement tags in MobilePush, authenticate your app and use the messageTag REST API call to send messages based on tag values.
- **[Who Receives These MobilePush Messages?](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_who_receives_these_messages.htm&release=264.0.0&type=5)**  
    If contacts in MobilePush meet certain conditions, they receive push notifications .=

#### See Also

- [Who Receives Your Push Notification](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_who_receives_your_message.htm&release=264.0.0&type=5 "Learn how MobilePush determines which devices to send to.")
- [Set Contact Attributes and Tags on iOS and Android](https://developer.salesforce.com/docs/marketing/mobilepush/guide/set-contact-attributes-tags.html)