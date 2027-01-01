---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a44c58bf7bb77d42e23b340f14bb3f3d403d10a6832da8dcb9492c9d6164d48
title: MobileConnect and Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_use_mobileconnect_with_journey_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_use_mobileconnect_with_journey_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6dad1cddcab572d9dc0d3580d220cccd30e97ffedd0cadd7d2b440ca12509df8
description: Before using MobileConnect with Journey Builder in Marketing Cloud Engagement, complete these prerequisites and review the information regarding personalization.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# MobileConnect and Journey Builder

Before using MobileConnect with Journey Builder in Marketing Cloud Engagement, complete these prerequisites and review the information regarding personalization.

## Prerequisites

- Confirm that MobileConnect, Content Builder, and Journey Builder are enabled for your account. Contact your Salesforce account executive for any issues.
- If you have these products, the SMS activity displays automatically in Journey Builder. If you don’t see the SMS activity in Journey Builder, contact your Engagement admin.

## Personalization Considerations

In Journey Builder, you can use Journey Builder entry source attributes to personalize your SMS messages. Journey Builder first attempts to pull the attribute value from the Journey Builder entry source. If no value is found, Journey Builder attempts to pull the attribute value from the contact record in the MobileConnect demographics table.

- **[Configure MobileConnect to Send SMS Messages with Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_in_mobileconnect.htm&release=264.0.0&type=5)**  
    You can send SMS messages in Journey Builder to create a sequence of messages, such as a welcome experience or an abandoned cart reminder.

#### See Also

- [Create an SMS Message in Content Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_create_sms.htm&language=en_US)
- [Create the SMS Activity in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_configure_sms_in_journey_builder.htm&language=en_US)