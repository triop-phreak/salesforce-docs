---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9f5e3ce511fc8afe360f0585bb1431a2f690d837be40654cc30f15f59ad69c2
title: Before You Generate Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_ac_prepare_grounding.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_prepare_grounding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0dd5ea00d1b1796161eef05661ff7cc1eda43f4bc09badf07ea9a5e73ed07de
description: For the best results, create your brand, marketing briefs, images, and other assets before generating content. Use these resources to ground your content and make sure that your content follows corporate standards and aligns with campaign goals.
products:
  - Marketing
release: "264"
---
# Before You Generate Content

For the best results, create your brand, marketing briefs, images, and other assets before generating content. Use these resources to ground your content and make sure that your content follows corporate standards and aligns with campaign goals.

## Set Up a Brand

A brand applies a consistent look and feel across your marketing content. In a brand, you define corporate colors, fonts, button styles, brand identity, and tone. Create as many brands as you need.

We recommend that you assign your primary brand as the default brand. The default brand settings extend to all of your Marketing Cloud Next content, but you can create other brands for specific events or products. See [Brand Your Content in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_brand.htm&release=264.0.0&type=5 "Apply a consistent look and feel, and build trust across your marketing content, while grounding the content that your Agentforce agents generate.").

## Set Up Marketing Briefs

A marketing brief is a Salesforce record that describes the campaign you want to create and helps the agent generate engaging, relevant content. For the best results, create a detailed brief that defines campaign goals, audience, measures, key messages, and calls to action. See [Create a Brief](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_create_brief.htm&release=264.0.0&type=5 "Define your campaign goals, audience, measures, key messages, and calls to action in a marketing brief.").

When you add a brief to your agentic workspace, generated content automatically considers audience signals from your brief details. These signals map your brief to target audiences, and content is customized accordingly. There’s no need to define your audience separately for each generated variant.

An effective brief helps to make sure that your generated content matches your campaign goals, audience, and key messages. The more detailed a brief is, the better.

- Provide a primary goal for the campaign, such as "Book a demo with a qualified lead," or "Reengage an existing customer to purchase a new product."
- Add KPIs, which make the goal measurable and tell the agent how to determine success, for example: "How many demos should be booked by using a unique scheduling link in a message."
- Include specific calls to action with corresponding URLs that the agent automatically adds to content. For example: "Book a meeting \[at a specific link\]," or "Download a white paper \[at a specific link\]."
- Add guardrails to describe what to avoid, such as "Don't mention price or competitors by name," or "Don't offer a specific discount."
- Describe your target audience.
- Provide key messages or ideas that you want to communicate to your audience.

## Prepare Assets and Documents

Have image assets and supporting documents that you want to use in content generation ready to upload. Examples of image assets include logos required by your brand or corporate-approved product photography. You can also upload PDF documents to use for grounding, such as existing or legacy marketing briefs.