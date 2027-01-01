---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f98177a345d13cba82094d7a608fa49b42078330e22ab89cfdee42ec4ec402ef
title: Unsubscribes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_unsubscribes.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_unsubscribes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30704fd20b5c63195147ebe66820f6c66b443fc3b3026e226fdc747ae1c6755a
description: The first time a message is sent through Marketing Cloud Connect to a contact, lead, or person account from Sales or Service Cloud, the recipient is added to the All Subscribers list in Marketing Cloud Engagement. For example, when an Engagement email is sent from Sales Cloud to a report containing contacts, those contacts are added to the All Subscribers list. The Engagement status for that subscriber is set to Active in the All Subscribers list.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Unsubscribes

The first time a message is sent through Marketing Cloud Connect to a contact, lead, or person account from Sales or Service Cloud, the recipient is added to the All Subscribers list in Marketing Cloud Engagement. For example, when an Engagement email is sent from Sales Cloud to a report containing contacts, those contacts are added to the All Subscribers list. The Engagement status for that subscriber is set to Active in the All Subscribers list.

The status of a subscriber changes from Active to Unsubscribed in Engagement, and the Email Opt Out field is enabled in Sales or Service Cloud when any of the following occurs:

- A subscriber clicks the Unsubscribe link in an email or the profile center.
- You click **Marketing Cloud Unsubscribe** on a contact, lead, or person account record in Sales or Service Cloud.

Enabling the Email Opt Out field only in Sales or Service Cloud doesn’t synchronize the subscriber status in Engagement. Always click **Marketing Cloud Unsubscribe** on the record.

Marketing Cloud Connect doesn’t support list unsubscribe. Use master unsubscribe to unsubscribe a recipient.

An unsubscribed status prevents all sends to the recipient unless you configure the system to only allow transactional sends, for example, a receipt of purchase. View the status of the subscriber from the All Subscribers list in Engagement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note Transactional sending requires Marketing Cloud Connect version 5.18 or later.

Marketing Cloud Connect supports the Active or Unsubscribed status only for a subscriber.

## Other Unsubscribes

- A subscriber can be unsubscribed in Engagement by updating the subscriber properties. This unsubscribe doesn’t synchronize the status in the Sales or Service Cloud. However, Engagement prevents Engagement email sends to the subscriber.
- Marketing Cloud Connect doesn’t support business unit-level unsubscribes for Enterprise 2.0 accounts. Subscribers are included in the All Subscribers list at the enterprise level and unsubscribed from all business units in the enterprise.

## Reactivating a Subscriber

In Sales or Service Cloud, click **Marketing Cloud Resubscribe** on the contact, lead, or person account record. This action disables the Email Opt Out field and changes the subscriber status to Active in the Marketing Cloud All Subscriber list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note Disabling the Email Opt Out field doesn’t synchronize the status in Marketing Cloud. Always click **Marketing Cloud Resubscribe**.

## How Can I See Contacts Who Have Unsubscribed?

In Sales Cloud, build a report where the Email Opt Out field = True.

Or, in Engagement, query \_Subscribers data view and return status.

#### See Also

- [Unsubscribes](https://help.salesforce.com/s/articleView?id=mktg.mc_es_unsubscribe_settings.htm&language=en_US)
- [Subscribers with Enhanced Subscriber Features in Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mc_es_subscribers_with_enhanced_subscriber_features.htm&language=en_US)
- [Update Subscriber Status in Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mc_es_update_subscriber_status.htm&language=en_US)