---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8de1877cc1e6d7fec6870cc1770c2ac6020fde3d0bff68730d1365dfd29d419
title: Expression Set Template for Stock Rotation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_stock_rotation_expression_set_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_stock_rotation_expression_set_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c553beb5ba8877fc9ecf0c86671da0cd1dda947aa7971e853924894e8a440ac4
description: Use the preconfigured expression set template, Ready_to_Use_CalcStockRotationClaimAmount, to validate stock rotation incentive claims and calculate payouts using the Business Rules Engine. This template contains the out-of-the-box rules for processing claims, ensuring that calculations are handled automatically.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Expression Set Template for Stock Rotation

Use the preconfigured expression set template, Ready\_to\_Use\_CalcStockRotationClaimAmount, to validate stock rotation incentive claims and calculate payouts using the Business Rules Engine. This template contains the out-of-the-box rules for processing claims, ensuring that calculations are handled automatically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Stock Rotation enabled.</td></tr></tbody></table>

You can use the preconfigured template as is, or clone it to customize calculation logic and validation rules. You can also use Decision Explainer to show users the reasoning behind calculated results. For more information, see [Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&language=en_US&type=5)