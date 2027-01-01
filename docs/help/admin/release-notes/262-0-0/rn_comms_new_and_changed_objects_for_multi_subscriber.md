---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4facc236beb8c3abe92d01034ff15b44ef797e4fd2d9304b8085e50807d924c
title: New and Changed Objects for Multi-Subscriber
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_comms_new_and_changed_objects_for_multi_subscriber.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_new_and_changed_objects_for_multi_subscriber.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 675f96a810c4591727115fac96f3cd08b021fe5ae6204e05e3512e0a9205519a
description: Do more with the updated Revenue Cloud for Communications objects for subscribers.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Objects for Multi-Subscriber

Do more with the updated Revenue Cloud for Communications objects for subscribers.

Stores the first name, last name, email, role, and MSISDN of a subscriber in a quote line item recipient

Use the SubscriberFirstName, SubscriberLastName, SubscriberEmail, SubscriberRole, MobStnIntlSbscrbDirNbr fields on the existing QuoteLineItemRecipient object.

Stores the first name, last name, email, role, and MSISDN of a subscriber in an order item recipient

Use the SubscriberFirstName, SubscriberLastName, SubscriberEmail, SubscriberRole, MobStnIntlSbscrbDirNbr fields on the existing OrderItemRecipient object.

Stores the group recipient type in a quote recipient group

Use the RecipientType field on the existing QuoteRecipientGroup object.

#### See Also

- [Developer Guide: _QuoteLineItemRecipient_](https://developer.salesforce.com/docs/atlas.en-us.comms_developer_guide.meta/comms_developer_guide/sforce_api_objects_quotelineitemrecipient.htm)
- [Developer Guide: _OrderItemRecipient_](https://developer.salesforce.com/docs/atlas.en-us.comms_developer_guide.meta/comms_developer_guide/sforce_api_objects_orderitemrecipient.htm)
- [Developer Guide: _QuoteRecipientGroup_](https://developer.salesforce.com/docs/atlas.en-us.comms_developer_guide.meta/comms_developer_guide/sforce_api_objects_quoterecipientgroup.htm)