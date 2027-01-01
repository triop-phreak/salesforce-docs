---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a314efeb19df8795d1741327983600f3edc2186fc5b6b0233896ccf83fb85dd5
title: Invocable Actions for Enterprise Quoting with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_invocable_actions_for_enterprise_quoting_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_invocable_actions_for_enterprise_quoting_with_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 463550e0d279b53729eb039b3b4d5888737de71e2f69bc436c02cbca8f9b8799
description: Use preconfigured invocable actions like Create Enterprise Quote and Add Offer Configuration to build custom agent actions. By simplifying multi-location grouping and deal duplication, you can accelerate sales cycles while maintaining strategic control.
products:
  - Communications
release: "264"
---
# Invocable Actions for Enterprise Quoting with Agentforce

Use preconfigured invocable actions like Create Enterprise Quote and Add Offer Configuration to build custom agent actions. By simplifying multi-location grouping and deal duplication, you can accelerate sales cycles while maintaining strategic control.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Enterprise Sales Management and the Agentforce for Communications add-on</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

Explore details of the prebuilt invocable actions within Enterprise Sales Management, designed for Agentforce.

- **[Create Opportunity Invocable Action](https://help.salesforce.com/s/articleView?id=ind.comms_create_opportunity_invocable_action.htm&release=264.0.0&type=5)**  
    Use this action to create an opportunity along with an associated quote and price list. For example, build agents that instantly create-opportunity-invocable-actiongenerate deals and quotes when a high-value lead is qualified.
- **[Create Enterprise Quote Invocable Action](https://help.salesforce.com/s/articleView?id=ind.comms_create_enterprise_quote_invocable_action.htm&release=264.0.0&type=5)**  
    Use this action to create an enterprise quote based on specific inputs, such as account and oppportunity details. For example, build agents that auto-generate complex enterprise quotes when an opportunity reaches the proposal stage.
- **[Create Group Invocable Action](https://help.salesforce.com/s/articleView?id=ind.comms_create_group_invocable_action.htm&release=264.0.0&type=5)**  
    Use this action to create a group for a specific quote and assign members to it, based on specified inputs. For example, a sales rep can group multiple store locations together to apply a bulk discount.
- **[Add Members to Quote Group Invocable Action](https://help.salesforce.com/s/articleView?id=ind.comms_add_members_to_quote_group_invocable_action.htm&release=264.0.0&type=5)**  
    Use this action to add quote members to a specific quote group. For example, build scripts that automatically sort and assign subscribers to department-based quote groups during bulk imports.
- **[Get Quote Members Invocable Action](https://help.salesforce.com/s/articleView?id=ind.comms_get_quote_members_invocable_action.htm&release=264.0.0&type=5)**  
    Use this action to get all quote members associated with a given quote. For example, you can retrieve all member data to calculate volume-based discounts across a specific enterprise quote.
- **[Get Quote Groups Invocable Action](https://help.salesforce.com/s/articleView?id=ind.comms_get_quote_groups_invocable_action.htm&release=264.0.0&type=5)**  
    Use this action to retrieve all groups associated with a specific quote. For example, you can fetch all quote groups to apply customized service-level agreements across different business units.
- **[Clone Record Invocable Action](https://help.salesforce.com/s/articleView?id=ind.comms_clone_record_invocable_action.htm&release=264.0.0&type=5)**  
    Use this action to clone a record and its related objects based on configuration. For example, you can instantly duplicate complex project templates including all predefined milestones and task dependencies.
- **[Async Job Status Invocable Action](https://help.salesforce.com/s/articleView?id=ind.comms_async_job_status_invocable_action.htm&release=264.0.0&type=5)**  
    Use this action to verify whether an asynchronous job is already running for a specific quote. For example, you can prevent duplicate processing by checking job status before initiating a new quote calculation.
- **[Update Prices in Bulk Invocable Action](https://help.salesforce.com/s/articleView?id=ind.comms_update_prices_in_bulk_invocable_action.htm&release=264.0.0&type=5)**  
    Apply price overrides across multiple quote line items in a single asynchronous request, without editing each line item individually.
- **[Update Attributes in Bulk Invocable Action](https://help.salesforce.com/s/articleView?id=ind.comms_update_attributes_in_bulk_invocable_action.htm&release=264.0.0&type=5)**  
    Update product attributes across multiple quote line items in a single asynchronous request without editing each line item individually.
- **[Create a Quote Invocable Action](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_quote_invocable_action.htm&release=264.0.0&type=5)**  
    Create an enterprise quote for an existing opportunity, or create an opportunity and its quote together in one request.
- **[Create Quote Members Invocable Action](https://help.salesforce.com/s/articleView?id=ind.comms_create_quote_members_invocable_action.htm&release=264.0.0&type=5)**  
    Use b2bCmexCreateQuoteMembers invocable action to create multiple quote members in one synchronous request, with optional duplicate detection.
- **[Add Products to the Enterprise Cart Invocable Action](https://help.salesforce.com/s/articleView?id=ind.comms_add_products_to_the_enterprise_cart_invocable_action.htm&release=264.0.0&type=5)**  
    Add multiple products to a quote or order asynchronously, including product attributes and only the members or groups you select.
- **[Get Quote Line Item Product and Attribute Details Invocable Action](https://help.salesforce.com/s/articleView?id=ind.comms_get_quote_line_item_product_and_attribute_details_invocable_action.htm&release=264.0.0&type=5)**  
    Retrieve product and selected attribute details for all line items on a quote or for specified quote line items.
- **[Convert Assets to a Quote in Batch Invocable Action](https://help.salesforce.com/s/articleView?id=ind.comms_convert_assets_to_a_quote_in_batch_invocable_action.htm&release=264.0.0&type=5)**  
    Use b2bCmexAssetToQuoteInBatch invocable action to convert assets to quote line items and create associated quote members in an asynchronous, two-stage batch process.