---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49e8b42c3ab0a22ee57b20127ac773c2bf723a969d72b121183c2082ff01b5ed
title: Request and Capture Customer Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_request_and_capture_existing_customers_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_request_and_capture_existing_customers_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f179abf9449e56cfc07030b56e175612b6c785f25c6f1220cdbdaf328a15a54c
description: Request and store customer information using the outbound and info capture templates in MobileConnect.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Request and Capture Customer Information

Request and store customer information using the outbound and info capture templates in MobileConnect.

For example, Northern Trail Outfitters wants to tailor their marketing campaigns to their customers’ ZIP codes. They create an outbound message. When customers respond, NTO prompts them to text in their ZIP code. NTO then stores this information in the contact record. NTO sends a confirmation message that includes a coupon code for 10% off the next in-store purchase when the customers show the coupon on their phone.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note You can capture more attributes in a single Info Capture message, but more messages can cost more for subscribers who have limited text and data plans.

1. Create the outbound message.
    1. In the outbound message, include the keyword in the info capture template. For example: Text ZIPCODE to find deals in your area!
2. Create an Info Capture message.
    1. Include the attribute to capture. For example: ZipCode.
    2. To prompt the subscriber to send in information, include an outbound response message. For example: Text in your ZIP code to find deals in your area!
    3. To confirm receipt of the information, include a confirmation message. For example: "Thanks for the information. Talk to you soon!" You can also include a coupon code in your confirmation message.
3. Schedule or send the info capture message.
4. Schedule or send the outbound message.