---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3e644912483c532b8e6943bf53c4f68a04d93463987a5e1a1121b9035fd0aa5
title: Use Transactional Reconciliation in Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_transactional_reconciliation_jb.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_transactional_reconciliation_jb.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2188aaa71c8e7af5482c447ee3c2fcc415e4e9effbcda680ef6ee87927e2b873
description: Journey Builder can use Transactional Reconciliation to monitor the outcome of transactional emails sent within a journey. When enabled, Marketing Cloud Engagement monitors messages and assigns a final disposition (Sent or Not Sent) based on delivery signals during the expiration window.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Use Transactional Reconciliation in Journey Builder

Journey Builder can use Transactional Reconciliation to monitor the outcome of transactional emails sent within a journey. When enabled, Marketing Cloud Engagement monitors messages and assigns a final disposition (Sent or Not Sent) based on delivery signals during the expiration window.

To use Transactional Reconciliation in Journey Builder, you must:

- Create a data extension from the `Sendable_Reconcilable_Data_Extension` template.
- Enable High-Throughput Sending (HTS) in your business unit.

For more information see, [How Transactional Reconciliation Works](https://help.salesforce.com/s/articleView?id=mktg.mc_es_configure_transactional_reconciliation_email.htm&type=5&language=en_US) and [Create a Sendable Data Extension for Transactional Reconciliation.](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_sendable_data_extension_transactional_reconciliation.htm&type=5&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note You can use Transactional Reconciliation only for transactional sends, and not for commercial or promotional email classifications.

1. In Journey Builder, open the journey and select the **Email**.
2. Select the email message.
3. Click **Delivery Options**.
4. You can see the **Transactional Reconciliation** section.
5. Select the **Reconcilable** checkbox.
6. Specify the **Reconciliation Expiration Time** in hours.
7. Save the activity and publish the journey.