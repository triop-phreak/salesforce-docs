---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 118221c3c24223f6b00d7dae991e264b17490b272eadd78a16c11175940bb08e
title: "Guided Setup: Campaign Send"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_guided_gs_campaign_send.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_guided_gs_campaign_send.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 001d75277cddc90adf3d66ac05aac46b163bc12c0ed6b458ac796ebf40c2c4ad
description: Use this guide to set up the Campaign Send workflow in Distributed Marketing for Marketing Cloud Engagement.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Guided Setup: Campaign Send

Use this guide to set up the Campaign Send workflow in Distributed Marketing for Marketing Cloud Engagement.

What Is Campaign Send?

Campaign sends allow users to add contacts, leads, or person accounts to single or multi-step journeys. These journeys can be simple, linear drip campaigns, engagements with engagement splits, AI, and more. Most messages can also be personalized for specific individuals or groups of people.

What kind of messages can you send using Campaign Send? The possibilities are endless, but some examples include:

- A welcome series to onboard a new customer
- An event management campaign to help drive attendance and follow up after the event
- A selling campaign to help reach the most individuals based on their channel preference and engagement

Your Setup Tasks

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)

Tip If you haven’t installed and set up Distributed Marketing, first check out [Guided Setup: Install and Set up Distributed Marketing](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_guided_getting_started.htm&release=264.0.0&type=5 "You saw the demos and identified compelling use cases that enable your advisors, partners, dealers, and others to inform, market, and sell to their customers at scale. Now, it’s time to start setting up Distributed Marketing for Marketing Cloud Engagement Use these guided setups to quickly activate new workflows for your teams.").

A unique Marketing Cloud Engagement Journey powers every Distributed Marketing Campaign Send and includes the same ingredients:

- A message
- A sender profile
- An entry event data extension

Create the individual ingredients in any order you prefer and combine them in a journey. Then share that journey with your users using the standard Salesforce Campaign object or campaign marketplaces. If you manage multiple brands or have different tiers of users, you can use sharing rules to control what content users can see and send.

When thinking about your campaign creation strategy, here are a few things to keep in mind:

- A single journey can power multiple campaigns, but a single campaign can only be powered by one journey.
- You can have all your users access the same campaign, or you can create a unique campaign for each user or team. Both approaches have pros and cons that depend on how you want to use campaigns and which of the powerful out-of-the-box tools, such as campaign influence, that you use. Your organizational structure is also a factor. We suggest creating a unique campaign for each user and using campaign hierarchy to relate them all together. You can decide on these options on a campaign-by-campaign basis. Regardless, users can only use Distributed Marketing to message individuals they have access to.

1. Create Content for Distributed Marketing
    
    Create an email or SMS message that you want to let your business users send. This process is the same way you create content for any Distributed Marketing send.
    
    1. Create an SMS message in Mobile Connect or an email in Content Builder with [Distributed Marketing content blocks](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_use_content_blocks.htm&release=264.0.0&type=5 "Use Distributed Marketing Content Blocks in Marketing Cloud Engagement to create sections of content for Distributed Marketing business users to personalize.") (MC).
    2. Save the content.
        
        Distributed Marketing emails are like [Marketing Cloud Engagement content for CAN-SPAM (or equivalent) requirements](https://help.salesforce.com/s/articleView?id=mktg.mc_es_can_spam_compliance.htm&language=en_US).
2. Create an Entry Event Data Extension
    
    The [entry event data extension](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_create_entry_event_data_extension.htm&release=264.0.0&type=5 "Create a standard, sendable data extension that captures information from the approved contacts that you use for journey messaging. For example, capture the sender email address and ID.") is the second step. Distributed Marketing uses Marketing Cloud Engagement data extensions to store information about the send, such as who sends it and who is receives it. Complete this step for any message you want to send with Distributed Marketing.
    
    Create a data extension for the Quick Send message (MC).
3. Create the Journey for the Campaign Send
    
    Distributed Marketing uses Journey Builder’s sending engine. For more information about the steps in this section, see [Create a Marketing Cloud Engagement Journey](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_create_marketing_cloud_journey.htm&release=264.0.0&type=5 "All messages in Distributed Marketing are sent using Marketing Cloud Engagement’s Journey Builder. Create single-message journeys to provide business users individual assets such as birthday emails, knowledge articles, or world event updates. Or create multi-message journeys to empower users with more involved engagements such as welcome series, drip campaigns, or event outreach campaigns. You create a unique journey for each asset or multi-step engagement, then share the journey with business users using Distributed Marketing’s Campaign or Quick Send Workflows.").
    
    A user with access to Journey Builder in Marketing Cloud Engagement completes these steps.
    
    1. Create a journey for this Quick Send.
    2. Add an API Entry Source activity, and configure with the new data extension.
    3. Drag on a Send Email activity, then add and configure the content created for this Quick Send using the Distributed Marketing sender profile.
    4. Configure Contact Entry
    5. Save and Activate your journey.