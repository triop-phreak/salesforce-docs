---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d758fff3b2d32078b00549dee7c379619b2c6d2a5de7e788ddc1a39595fcf117
title: Send Outbound Engagements from a List View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/outbound_engagement_list_send_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.outbound_engagement_list_send_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d721182d02b4f81e519387d62e3ee5956df0d86a145e5778307d295fa85b4899
description: Send an outbound engagement to selected records from a list view without creating a new campaign for each request.
products:
  - Marketing Cloud Next
  - Loyalty Management
  - Cross Cloud
release: "264"
---
# Send Outbound Engagements from a List View

Send an outbound engagement to selected records from a list view without creating a new campaign for each request.

Before you begin, make sure that an administrator has created a manual-send outbound engagement template with a List Page placement for the object that you use. The template's flow must be configured to send to the selected records.

1. Open a list view for an object that has a manual-send outbound engagement template.
2. Select one or more records and click **Send Message**.
3. Select a business area and a purpose to filter the templates.
4. **Optional:** Search for a template by name or description.
5. Select an outbound engagement template, and then click **Next**.
6. Select a flow and the channel that you want to use.
7. Select a communication subscription and sender for the selected channel.
8. Review the message preview.
9. Click **Send Messages**.

The system creates an outbound engagement, adds the selected recipients, and sends the message.