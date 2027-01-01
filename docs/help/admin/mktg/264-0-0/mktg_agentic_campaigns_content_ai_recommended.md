---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5986fc7a71a0bd299b706fd2d5b3f83b1315867b6d9b7c9253d118dc0c5256f5
title: How AI Recommended Content Works in an Agentic Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_agentic_campaigns_content_ai_recommended.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_agentic_campaigns_content_ai_recommended.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98918ac56c0ec1daaaf9cd14b8c3549342eb7f92234f805f3201b323def7878e
description: AI recommended content changes for each person. Learn how an AI model picks items at send time, which goals it supports, and what happens at activation.
products:
  - Marketing
release: "264"
---
# How AI Recommended Content Works in an Agentic Campaign

AI recommended content changes for each person. Learn how an AI model picks items at send time, which goals it supports, and what happens at activation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&amp;release=264.0.0&amp;type=5" title="Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.">View supported editions</a>. Marketing Cloud Advanced and Growth</td></tr></tbody></table>

## AI Recommended Content and Standard Content

An agentic campaign can use two kinds of content.

  
| Kind | What it does | When to use it |
| --- | --- | --- |
| AI recommended content | Has personalized blocks. For each person, an AI model picks the best item for each block at the time of send. | You want each person to see the item that fits them best. |
| Standard content | Has no personalized blocks. Everyone receives the same message. | The message must stay fixed, or no AI recommended content fits your campaign goal. |

One email can send a different product, offer, or media item to each person. A personalized block is a place in a message where the item changes from person to person.

Campaign Agent and the AI model make different choices. Campaign Agent decides which email each person receives. For AI recommended content, the AI model picks the items inside that email.

## How AI Recommended Content Works

AI recommended content has three stages.

1. **Author:** You create an email with personalized blocks. The items in each block come from a data graph, such as products, media, or offers.
2. **Prepare:** When you activate the campaign, an AI model is created for each piece of AI recommended content. Personalization manages these AI models. Each AI model gets its own copy of your content, connected to it so it can pick items from your data graph. Your original content doesn't change.
3. **Decide:** When the campaign sends, the AI model picks the best item for each person for each block.

The campaign can't send until every AI model finishes training. For more information about the AI models, see [Creating and Training Salesforce Personalization Recommenders](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender.htm&type=5&language=en_US).

## Where AI Recommended Content Applies

AI recommended content is available with these conditions.

- **Channel:** Email only. For other channels, such as SMS, use standard content.
- **Data:** The data graphs for your campaign goal are set up by your Data Cloud admin.

AI recommended content supports these campaign goals. For each goal, the table lists the content that you can personalize and the data that your Data Cloud admin sets up. If your goal isn't listed, use standard content.

   
| Campaign goal | Content that you can personalize | Item data graph root DMO | Required in the profile data graph |
| --- | --- | --- | --- |
| Orders | Products | Goods Product or Product | Email Engagement; Product Order Engagement with Sales Order Product Engagement as its child |
| Orders | Offers | Offer | Email Engagement; Product Order Engagement with Sales Order Product Engagement as its child |
| Email Clicks | Products, articles, banners, offers | Goods Product or Product, Knowledge Article Version, Electronic Media, Offer | Email Engagement |
| Add to Cart | Products | Goods Product or Product | Email Engagement; Shopping Cart Engagement with Shopping Cart Product Engagement as its child |
| Add to Cart | Offers | Offer | NA |
| Article Views | Knowledge articles | Knowledge Article Version | Email Engagement, Knowledge Article Engagement |
| Article Clicks | Knowledge articles | Knowledge Article Version | Email Engagement, Knowledge Article Engagement |

For Orders and Add to Cart, you personalize either products or offers in each personalized block.

For all goals, the profile data graph is real-time and uses Unified Individual as the root DMO. If a required DMO or field is missing, the campaign flow shows an error. For the data graph setup, see [Set Up the Data Graph in Data 360](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_agentic_campaigns_data_graph.htm&release=264.0.0&type=5 "Set up your data graph with the information you need in your campaigns."). For the goal definitions, see [Use Goals in Agentic Campaigns](https://help.salesforce.com/s/articleView?id=mktg.mktg_agentic_campaigns_goals.htm&release=264.0.0&type=5 "A goal defines the conversion that an agentic campaign is measured on, such as orders or form submissions. The target is the count or amount that you want to achieve during the campaign dates. After you activate the campaign, the Marketing Campaign Agent measures attributed conversions against the target and uses behavioral signals, such as clicks and views, to optimize channel, content, and timing. For example, for an Orders goal with a $150,000 target, the agent attributes email and SMS engagement to order revenue and shows progress and forecast against the $150,000 target.").

## What Happens at Activation

When you activate a campaign that uses AI recommended content, the campaign shows a banner while training runs. Training can take a while. The campaign activates when training finishes.

When training finishes, a flow is created and activated for the campaign. In the flow, your original email is replaced with the copy that uses the AI model. For the steps, see [Use Content in an Agentic Campaign](https://help.salesforce.com/s/articleView?id=mktg.mktg_agentic_campaigns_use_content.htm&release=264.0.0&type=5 "Give your agentic campaign approved, on-brand content to send. Generate email and message content in an agentic content workspace, publish it to Salesforce CMS, and add it to your campaign. Campaign Agent decides which content each person receives and favors the content that performs best.").

If the campaign can't use AI recommended content, an error banner replaces the activation banner. The banner is shown when the goal's data isn't mapped correctly or when AI model training fails. For a data mapping issue, ask your Data Cloud admin to check the data graphs for your campaign goal.

#### See Also

- [Use Content in an Agentic Campaign](https://help.salesforce.com/s/articleView?id=mktg.mktg_agentic_campaigns_use_content.htm&release=264.0.0&type=5 "Give your agentic campaign approved, on-brand content to send. Generate email and message content in an agentic content workspace, publish it to Salesforce CMS, and add it to your campaign. Campaign Agent decides which content each person receives and favors the content that performs best.")