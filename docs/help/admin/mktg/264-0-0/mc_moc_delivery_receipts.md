---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b06b1972c734e02810e88cbd217f18338c20611c33229f6853fbf5d4f731a9ea
title: MobileConnect Delivery Receipts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_delivery_receipts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_delivery_receipts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9641eef512b01477e8cdffb0cb5e50535c7b2f6be93ce820e91ee42452b40ad
description: Delivery receipts, known as DLRs, are used to report SMS delivery.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# MobileConnect Delivery Receipts

Delivery receipts, known as DLRs, are used to report SMS delivery.

MobileConnect reports a successfully deployed message as delivered until an undelivered DLR is returned.

A market’s aggregator and carrier generate these DLRs:

- Aggregator DLRs indicate that a message was received by Marketing Cloud Engagement and passed to the carrier.
- Carrier DLRs are terminal and indicate that a message was delivered, undelivered, expired in the carrier network, or is unknown. There are two types of carrier DLRs:
    - Handset DLRs: Confirmation from a handset that a message was delivered
    - Network or SMSC DLRs: Acknowledgment from the carrier that a message was received.

Delivery receipts share these characteristics:

- DLRs indicate that a message was delivered or not delivered.
- DLRs don’t indicate when a message was delivered or that it was read.
- DLR timestamps indicate when a DLR was returned.
- DLRs can take up to 72 hours to be received from carriers.
- DLRs aren’t read receipts.
- DLRs don’t indicate when a message was received but do indicate that it was received.
- DLRs sometimes aren’t returned in chronological order.
- Although rare, some carrier DLRs aren’t returned to Engagement.

Engagement depends on mobile providers to generate a pass-back DLR, which can take up to 72 hours but typically come back within 1 hour. The delay between message deployment and DLR confirmation can be due to these reasons:

- A message is in the carrier retry process and is still attempting delivery.
- The carrier is experiencing high volumes and the DLR channel is latent.
- The carrier is experiencing a major or minor outage, and DLRs are being queued.
- Some handset DLRs aren’t returned to Engagement.

## DLRs in International Sends

DLRs are a universal delivery reporting service, but DLR fidelity and reliability vary by country. Some carriers don’t return DLRs at all. Also, the industry is known for SMS application-to-person services where fake DLRs are used via gray or low-quality routes. This practice provides an inflated or 100% delivery rate.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_important.png)

Important Although SMS has a high delivery rate, delivery of an SMS message depends on following best practices when sending to a particular market or region. For country-specific guidance, consult the [MobileConnect Guides for SMS Sending](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_mobileconnect_enablement_guides.htm&release=264.0.0&type=5 "Review the MobileConnect SMS sending guidelines and restrictions for your country. The information provided does not, and is not intended to, constitute legal advice. Instead, all information is for general informational purposes only. Consult your own independent legal counsel for guidance on your MobileConnect use cases and applicable legal and industry requirements.").

## Where Can I See Delivery Receipts?

Standard reports in MobileConnect simplify delivery with either a delivered or undelivered status. To see the full suite of DLRs, refer to [SMS Status Codes](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/sms-status-codes.html).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note DLRs are slightly different for each global carrier. Engagement consolidates them in standard status codes to allow for universal reporting of SMS delivery.

You can also see DLRs using the [SMSMessageTracking Data View](https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_view_sms_message_tracking.htm&language=en_US) and [this API call](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_sms/getMessageContactDelivery.html).