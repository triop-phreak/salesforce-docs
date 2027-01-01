---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fae5cf8d2fb924db20c8ebd2331e47b95587024256b68acfa22e39833d7832d5
title: Create an Outbound Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/outbound_engagement_create_engagement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.outbound_engagement_create_engagement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e1219a034bc9b8f88638b66e6feebebe54e1e109ebc668aa2349c4756c8c0ac
description: Create an outbound engagement to configure and deliver a communication to a target audience.
products:
  - Marketing Cloud Next
  - Loyalty Management
  - Cross Cloud
release: "264"
---
# Create an Outbound Engagement

Create an outbound engagement to configure and deliver a communication to a target audience.

1. Open the Outbound Engagement component.
2. Select the **Engagement Purpose** for the communication that you want to create.
3. Select an outbound engagement template, and then click **Next**.
4. On the Configure Outreach modal window, provide the required information for the selected template.
    1. For a campaign-based template, enter a **Campaign Name**. Optionally, select a **Type** and enter a **Start Date** and **End Date**.
    2. For a flow-based template, enter a **Flow Label** and **Flow API Name**.
5. If the template requires a target audience, select an **Audience Type**, and then search for and select a Data Cloud Segment or an Actionable List.
6. Click **Next**.
7. On the Configure messaging and branding modal window, configure the settings for each available channel.
    1. For email, select a **Sender Email Address** and **Communication Subscription**.
    2. For SMS, select a **Sender Code** and **Communication Subscription**.
    3. To apply approved styles to supported content, select a published **Brand**.
8. Click **Done**.

The outbound engagement is created that references the selected template and associated campaign or flow.

On the Outbound Engagement Content Resources app, you can view the details of the campaign or flow. Open the resource reference record to update and activate your campaign or flow.