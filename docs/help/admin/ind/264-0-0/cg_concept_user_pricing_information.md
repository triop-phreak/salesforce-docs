---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee4aa512d09e82aeeca59393d163244662f05f88eaf752cec012b50c8ba4209a
title: Pricing Information in Retail Execution Orders (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_user_pricing_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_pricing_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6120783e27db73a7e9062ee9ae8ce0d62152f645ea398f6cb012fdf214356840
description: Pricing information is stored in the order header and order item objects that are used for printing and interfacing. The pricing condition-related information is stored in the respective pricing-information attribute of the order and order item objects. To store pricing information, set the Generate Pricing Information field of the order template to Yes.
products:
  - Consumer Goods
release: "264"
---
# Pricing Information in Retail Execution Orders (Enhanced Model)

Pricing information is stored in the order header and order item objects that are used for printing and interfacing. The pricing condition-related information is stored in the respective pricing-information attribute of the order and order item objects. To store pricing information, set the Generate Pricing Information field of the order template to Yes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in , <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important This feature is available in English only and isn't supported in other languages.

By using the Detailed Pricing Information button, you can view the pricing information in the Order Header section post save.

The header information shows the identification, customer, order currency, gross total and the total value. The Item information section shows the base price and calculation total for each basket item. You can view the calculation steps, search steps, scales, and the pricing conditions to arrive at the pricing for the order. You can download the pricing information using the Download Pricing Information section.

- **[JSON Structure for Pricing Information (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_json_structure.htm&release=264.0.0&type=5)**  
    During penny perfect pricing calculation, the pricing information of the order header steps and order item steps is stored as JSON files in the object's pricing information fields.