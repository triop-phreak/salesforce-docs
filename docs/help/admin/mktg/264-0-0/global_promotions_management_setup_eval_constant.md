---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d42dac2155b153f6a5da8e18f1afda7814b62a6775e72d655bd4b6c99a43a95
title: Create Constant Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_eval_constant.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_eval_constant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13b7f8c8f19ddf448007385f59c0f0c71d8951906e3f43248a96a93283b3e807
description: If your variables lack context tags, create a constant resource to serve as a placeholder for fixed values in your pricing procedures. Constants are used for inputs, outputs, and other values passed from a pricing element.
products:
  - Marketing
release: "264"
---
# Create Constant Resources

If your variables lack context tags, create a constant resource to serve as a placeholder for fixed values in your pricing procedures. Constants are used for inputs, outputs, and other values passed from a pricing element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

To create the CartPromotionEvaluationAndExecution pricing procedure, you must create these constant resources.

  
| Name | Data Type | Value |
| --- | --- | --- |
| DiscountType | Text | Amount or Percent |
| DistributionLogic | Text | Equal or Proportionate |
| DistributionType | Text | NetUnitPrice or ItemNetTotalPrice |

Create the required constant resources.

See [Create Constant Resources](https://help.salesforce.com/s/articleView?id=ind.pricing_create_constant_resource.htm&language=en_US).