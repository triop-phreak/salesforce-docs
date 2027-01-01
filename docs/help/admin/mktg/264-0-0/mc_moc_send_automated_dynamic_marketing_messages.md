---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b72f6c3955556306eaa1de4bedd67ba5811e9757f27cf314bb4cec37c0a5e8f
title: Send Automated Personalized Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_send_automated_dynamic_marketing_messages.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_send_automated_dynamic_marketing_messages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f0ba3fd8e188866e2aa403a830e2f5094ac2fbd8a5a7cf05d52093b2a843c64
description: Use Automation Studio and the MobileConnect outbound message template to automatically send personalized messages in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Send Automated Personalized Messages

Use Automation Studio and the MobileConnect outbound message template to automatically send personalized messages in Marketing Cloud Engagement.

For example, Northern Trail Outfitters wants to send regular reminders to their subscribed customers about ongoing or upcoming sales. They create an outbound message in MobileConnect for each sale and include personalization strings in each message. At send time, MobileConnect replaces the personalization strings with applicable customer attributes, ensuring that each subscriber gets a personalized message. Automation Studio manages the sends for all the outbound messages, making sure that the correct message goes out at the correct time.

![Screenshot of Personalized Outbound SMS Messages](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/automatedpersonalizedmessages.png)

1. In Contact Builder, link all applicable data extensions to the MobileConnect Demographic attribute group.
    
    For example, to use information about past purchases in your message, link MobileConnect Demographics to another data extension that contains purchase history for each mobile number.
2. In MobileConnect, create an outbound message.
    1. Select the automation send method so that the message appears in Automation Studio.
    2. To insert personalization strings into your message, click **Insert Content**. Use AMPscript to add additional information.
3. In Automation Studio, add the outbound message to an automation.