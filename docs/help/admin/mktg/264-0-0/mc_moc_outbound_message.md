---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3774994610ab95fe26d7229cfe599b727f1d606571a4f7815a60a6724a56d811
title: Create an Outbound Message in MobileConnect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_outbound_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_outbound_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c8671f7ed2d4f7d2d33d4d646c00670dff8a0e7cc190286fceada5dd918977c
description: Use the Outbound Message template to create and send an SMS message to your subscribers in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create an Outbound Message in MobileConnect

Use the Outbound Message template to create and send an SMS message to your subscribers in Marketing Cloud Engagement.

1. On the MobileConnect Overview screen, click **Create Message**, and then select the **Outbound** template.
2. Enter a name for the message.
3. Select the short or long code to use.
4. Select the send method.
    - To send immediately or at a specified time, use **Schedule**.
    - To send via the MobileConnect REST API, use **API Trigger**.
    - To send as part of an automation in Automation Studio, use **Automation**.
5. Select the audience or create a list.
6. Exclude audiences, as necessary.
7. Enter the message text and click **OK**.
    
    If you insert personalization strings or AMPscript, the character count isn’t available.
8. Enter and review the rest of the information.
9. Set the delivery date and time.
10. Schedule, send, or activate the message.