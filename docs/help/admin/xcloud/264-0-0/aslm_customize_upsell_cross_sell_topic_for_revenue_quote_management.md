---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 816b484cb328c575ace22a5a6910fd9c33bb3347261617f7a9aac2f1a7c0f8b7
title: Customize Upsell and Cross-sell Topic to Use Revenue Cloud Quoting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_customize_upsell_cross_sell_topic_for_revenue_quote_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_customize_upsell_cross_sell_topic_for_revenue_quote_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 103a4ee574c4bb87a88bc23068e8e63c548ecedf022f2716b4d7cb01f8bb036f
description: Customize the standard Upsell and Cross-Sell agent topic if you want to utilize the Revenue Cloud quoting capabilities. This customization gives you greater flexibility to manage complex quotes, supporting multiple line items and precise, per-line-item discounting.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Customize Upsell and Cross-sell Topic to Use Revenue Cloud Quoting

Customize the standard Upsell and Cross-Sell agent topic if you want to utilize the Revenue Cloud quoting capabilities. This customization gives you greater flexibility to manage complex quotes, supporting multiple line items and precise, per-line-item discounting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, and Manufacturing Cloud, with Agentforce enabled. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View edition availability</a>.</td></tr></tbody></table>

Revenue Quote Management uses modular actions, so you can reuse a single quote to add multiple products with individual discounts.

Before getting started, ensure these actions are available and enabled on your org.

- Agentforce Platform Action
    - [Identify Object by Name](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_object_by_name.htm&language=en_US&type=5)
- Revenue Actions
    - [Create Initial Quote](https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_create_initial_quote.htm&language=en_US&type=5)
    - [Add Quote Line Item to Quote](https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_add_quotelineitems_to_quote.htm&language=en_US&type=5)
    - [Apply Discount To Quote Line Item](https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_apply_discount_to_quotelineitem.htm&language=en_US&type=5)
    - [Get Product Selling Model for Products](https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_qocal_get_product_selling_model_for_products.htm&language=en_US&type=5)
    - [Query Quote Line Items](https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_cloud_query_quote_line_items.htm&language=en_US&type=5)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note You can use Revenue actions without a full Revenue Quote Management agent setup. Simply add the out-of-the-box (OOTB) Revenue actions to the Upsell and Cross-sell agent topic and complete the following configurations.

- **[Create and Configure Opportunity Custom Action](https://help.salesforce.com/s/articleView?id=xcloud.aslm_create_and_configure_opportunity_custom_action.htm&release=264.0.0&type=5)**  
    Build an autolaunched flow to automate Opportunity record creation. Next, convert this flow into an Agentforce action.
- **[Configure the Agent Topic to Use Revenue Cloud Quoting](https://help.salesforce.com/s/articleView?id=xcloud.aslm_configure_the_custom_action_to_create_opportunities.htm&release=264.0.0&type=5)**  
    Update the Upsell and Cross-sell agent topic by adding or removing specific actions. Refine the instructions to enable the agent to use Revenue Cloud quoting capabilities.