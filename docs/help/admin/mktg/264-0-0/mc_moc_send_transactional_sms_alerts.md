---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1787f305c75923eaa658770a0112050f8073f59ece167e38fc21ae309390e586
title: Send Automated Transactional Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_send_transactional_sms_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_send_transactional_sms_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fbdec59a9fc0d41d6fbd5c28a74d4c7b57e6f317c0d3e1cf6a4e9afc8c35332
description: Send automatic alerts about account activity using the MobileConnect outbound message template and a QueueMO REST API call.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Send Automated Transactional Alerts

Send automatic alerts about account activity using the MobileConnect outbound message template and a QueueMO REST API call.

For example, Fortune One Financial wants to use SMS messages to alert their customers about important account events, such as deposits, withdrawals, or low available funds. They set their system to trigger a REST API call to MobileConnect when these events take place, and the customer receives the applicable SMS message.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_tip.png)

Tip The API call can include additional information, such as contact references that link the message to stored contact information and provide values for personalization.

1. In Contact Builder, link all applicable data extensions to the MobileConnect Demographic attribute group.
    
    For example, to use information about past purchases in your alert, link MobileConnect Demographics to another data extension that contains purchase history for each mobile number.
2. In MobileConnect, create an outbound message.
    1. Select the automation send method so that the message appears in Automation Studio.
    2. To insert personalization strings into your message, click **Insert Content**.
    3. Use AMPscript to add additional information.
3. Note the API key that MobileConnect provides when you activate the outbound message.
4. To trigger the appropriate message, add the API key to the call.
    
    **Example**
    
    POST https://www.exacttargetapis.com/sms/v1/messageContact/MESSAGEAPIKEYHERE/send