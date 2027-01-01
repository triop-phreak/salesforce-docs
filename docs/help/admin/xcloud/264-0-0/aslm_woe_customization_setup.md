---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc81de51ecb60dbfb5ccea32c48aa97eded88782c30a1fb1ae8acdf6da337a28
title: Customize Work Order Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_woe_customization_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_customization_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 189e4f1c05ccf5adf8dd3e6bf158a25954af27e3a5d096e8bda8eb3e20f3e78a
description: Configure and customize the Work Order Estimation flow to align with your specific needs.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Customize Work Order Estimation

Configure and customize the Work Order Estimation flow to align with your specific needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note Limit customizations to the Work Order Estimation feature to those specified in the Customizations for Work Order Estimation section. This also includes changes to the out-of-the-box Omniscript.

- **[Extend Default Context Definition for Work Order Estimation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_extend_default_context_definition.htm&release=264.0.0&type=5)**  
    You can extend the Out-Of-The-Box (OOTB) context to create a custom context definition with additional attributes, without modifying existing ones. Similarly, you can extend the mapping to include additional mappings, without changing the existing ones.
- **[Customize the Name of Your Proposal Template in Salesforce Document Generation for Work Order Estimation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_custom_proposal_template_name_in_salesforce_document_generation.htm&release=264.0.0&type=5)**  
    You can use a different name for the proposal template.
- **[Custom Pricing for Work Order Estimation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_custom_pricing.htm&release=264.0.0&type=5)**  
    You can tailor the pricing procedures and settings as per your requirements.
- **[Create and Update Custom Quotes for Work Order Estimation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_implement_your_own_quoting_api_parent.htm&release=264.0.0&type=5)**  
    Create or update quotes by using preferred customizations, implementing your own quoting API. Launch the flow from any of the available records, such as accounts, assets, quote, order, and worktypegroup.
- **[Create and Update Custom Quote Line Item for Work Order Estimation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_create_and_update_custom_quote_line_item_for_work_order_estimation.htm&release=264.0.0&type=5)**  
    Create a quote line item from an Asset Lifecycle Management flow. Launch The flow from any of the available records, such as accounts, assets, quote, order, and worktypegroup.
- **[Extend Work Order Estimation Customizing Flow and Using Custom Lightning Web Component](https://help.salesforce.com/s/articleView?id=xcloud.aslm_extend_work_order_estimation_customizing_flow_and_using_custom_lightning_web_component.htm&release=264.0.0&type=5)**  
    Work Order Estimation (WOE) is made more modular, comprehensive, and customizable by using LWC, Lighting Messaging Services (LMS) and flows. To customize or extend WOE default implementation you can modify the existing flow as well as built custom LWCs to add or replace existing ones as per your requirements.