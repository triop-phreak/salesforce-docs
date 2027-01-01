---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5610fe6dbf5a57775f6db79a4d9b23f4741f2916bd801e8c17c5a0e047fab9b
title: Journeys for Campaign Sends
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_journeys_for_campaign_sends.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_journeys_for_campaign_sends.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1527a4f8d0c0766ab507b8cda07a7057a9104f15fd1c60877574bcb659b585e
description: To create a unique journey for marketing activities when using the Distributed Marketing Campaign Send workflow in Marketing Cloud Engagement, follow these steps.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Journeys for Campaign Sends

To create a unique journey for marketing activities when using the Distributed Marketing Campaign Send workflow in Marketing Cloud Engagement, follow these steps.

When you create journeys for Quick Sends, consider the following.

- Journeys created for campaign sends can include any number of standard or custom activities. However, Distributed Marketing only shows business users email and SMS activities.
- A single journey can be connected to multiple CRM campaigns, but a campaign can only be connected to a single journey at once. For example, give individual users access to their Welcome Series campaign, but power all the campaigns with the same journey to help scale marketing’s efforts. Use campaign hierarchy to allow child campaigns to automatically use the connect journey of the parent account.
- To avoid adding individuals to multiple journeys at the same time, use a unique entry source per journey.
- A contact filter isn’t required for Distributed Marketing, but can be used as needed.
- Any contact entry setting can be used for Campaign Sends, but we suggest allowing re-entry always or after exiting for most use cases.

1. In Marketing Cloud Engagement, navigate to **Journey Builder**.
2. Create a Multi-Step Journey.
3. Drag an **API Event** entry source onto the journey canvas.
4. Configure the entry source with the unique event data extension you created for this journey.
5. Drag journey activities onto the canvas.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)
    
    Tip The **Activity Name** is displayed to users in various places, including the **Campaign Messages** component sorted alphanumerically. If you use flow control splits, consider using a naming convention to group message options. For example, 2a. Email Follow-up and 2b. SMS Follow-up, to help users understand that recipients receive an email or SMS message as a follow-up message.
6. Define the contact entry mode.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)
    
    Tip To allow business users to add an individual to the journey only once, select **No re-entry**. To allow business users to add an individual to the journey multiple times, select **Re-entry anytime** or **No re-entry after exiting**. Regardless of the contact entry mode in Journey Builder, contacts and leads can be added to a campaign only once.
7. Name the journey and add a description.
8. Activate the journey. The journey can now be connected to a campaign.

- **[Campaign Inheritance and Distributed Marketing](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_campaign_inheritance_and_distributed_marketing.htm&release=264.0.0&type=5)**  
    Use campaign hierarchies to manage content distribution when multiple individuals must use the same general marketing activity. For example, use a Welcome drip campaign instead of giving everyone access to the same campaign record.