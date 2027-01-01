---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b37709f314228f09d5218ad548838c81b1dbadcaca1b5acf7ec64917e42bc847
title: Send SMS Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/messaging_for_sales_sms_send.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.messaging_for_sales_sms_send.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90a1ccbdc2d78fdec0d8d4646be2548d824af5a8e592031df1659f9c9695483b
description: To send SMS messages to customers and prospects, use the Activity Composer on lead, contact, and person account detail pages. If you use Sales Engagement cadences, you can complete SMS message steps from the To Do List or Work Queue.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Send SMS Messages

To send SMS messages to customers and prospects, use the Activity Composer on lead, contact, and person account detail pages. If you use Sales Engagement cadences, you can complete SMS message steps from the To Do List or Work Queue.

| REQUIRED EDITIONS |
| --- |
| [View supported editions.](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&type=5&language=en_US) |
|   |

To allow SMS messaging from the Activity Composer, your Salesforce admin must add the Send Message action to the composer on your lead, contact, or person account page layouts.

- To send a message from a record detail page, choose the **Send Message** action in the Activity Composer. Click on the phone number that you are assigned as a sales rep and then press **Start Conversation**. If you have more than one phone number enabled for enhanced messaging, choose the number you want to use from the menu.

![The SMS Message Composer on a contact detail page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/messaging_for_sales/messaging_for_sales_activity_composer.png)

When a customer replies to your message, go to Conversation History to continue your messaging session.

![The Conversation tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/messaging_for_sales/messaging_for_sales_conversation.png)

When an SMS messaging step comes due for a target in a Sales Engagement cadence, it appears as a task in the your To Do List and Work Queue. You can click the task to send a message.