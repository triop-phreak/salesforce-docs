---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0235416327346e73fa871a47eab03b1b7cb4839e68a6f6c9af8aff08ad85ac7
title: How Outbound Engagement Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/outbound_engagement_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.outbound_engagement_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00fd97ccf16e8ddc1773bdce79b7bc6fa576f777e7e38f103e21231edbe7ad5d
description: Outbound engagement provides an automated, end-to-end process that enables you to deliver targeted, personalized communications to your audience. From template selection to event-driven delivery, each component works together to ensure your messages reach the right people at the right time.
products:
  - Marketing Cloud Next
  - Loyalty Management
  - Cross Cloud
release: "264"
---
# How Outbound Engagement Works

Outbound engagement provides an automated, end-to-end process that enables you to deliver targeted, personalized communications to your audience. From template selection to event-driven delivery, each component works together to ensure your messages reach the right people at the right time.

The outbound engagement lifecycle follows these main phases:

## Select an Engagement Template

The process begins by choosing a suitable outbound engagement template. The template serves as the core foundation for your message structure and determines the criteria, channel options, and distribution settings for your communication.

For more information about creating outbound engagement templates, see [Create a Custom Outbound Engagement Template](https://help.salesforce.com/s/articleView?id=ind.outbound_engagement_create_custom_template.htm&release=264.0.0&type=5 "Create a custom outbound engagement template by selecting an existing flow or campaign, configuring template details, and defining where the template appears in your org. Optionally enable on-demand mode so that users can trigger communications directly from list views.")

## Configure the Campaign and Target Audience

Next, you set up a campaign to drive the outbound engagement. During this phase, you define the campaign’s basic details and assign a relevant Data Cloud segment to serve as your target audience, ensuring your messaging reaches the precise customer cohort.

For more information about campaigns, see [Send a Message with a Marketing Campaign](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_send_message.htm&language=en_US&type=5).

For more information about target audience, see [Target Audiences with Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_audiences.htm&language=en_US&type=5).

## Customize the Automated Flow

Once the campaign and audience are defined, you tailor the customer journey using Flow Builder. The underlying flow connects your campaign to specific triggering events and automates content distribution allowing you to customize elements like delivery schedules, wait times, or conditional reminder emails.

For more information about customizing a flow, see [Working with Campaigns and Flows](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_working.htm&language=en_US&type=5).

## Trigger and Deliver Communications

After the setup is finalized and activated, the outbound engagement runs seamlessly in the background. When the specified event triggers, the system automatically sends the customized, multi-channel communication to the designated audience without requiring manual intervention.