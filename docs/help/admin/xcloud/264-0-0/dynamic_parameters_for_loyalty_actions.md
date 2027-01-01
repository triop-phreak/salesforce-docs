---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f56effa08a75c26ccdb6e9ae90d7e44e8abf18ee398074fae2398e19f857574
title: Dynamic Parameters for Loyalty Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/dynamic_parameters_for_loyalty_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.dynamic_parameters_for_loyalty_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65041dc610502afb2761f0d400251eea688168d17486065555ba601cacac1d2c
description: When you define an action in the Promotion Setup rules for a loyalty program process, you can create process parameters to pass the input values either dynamically or by selecting inputs from a fixed set.
products:
  - Loyalty Management
release: "264"
---
# Dynamic Parameters for Loyalty Actions

When you define an action in the Promotion Setup rules for a loyalty program process, you can create process parameters to pass the input values either dynamically or by selecting inputs from a fixed set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

You can enter a value for an input field or select a parameter that contains the value. In the loyalty program process rule, select a Loyalty Management object field to provide the value for the action’s input parameter.

In the promotion setup rule, for input type, if you select **Resource**, and then you can select the values for the input parameters of these actions:

- Credit Points action: Currency Name parameter
- Debit Points action: Currency Name parameter
- Get Member Points Balance action: Currency Name parameter
- Issue Voucher action: Voucher Definition Name parameter
- Get Member’s Tier action: Tier Group parameter
- Update Current Value for Member Attribute action: Engagement Attribute parameter
- Get Member’s Attributes Values action: Engagement Attribute parameter
- Assign Badge to Member action: Loyalty Program Badge parameter
- Check Member Badge Assignment: Loyalty Program Badge parameter

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example In the Issue Voucher action, for the Voucher Definition Name input parameter, you can add Resource as the value type.