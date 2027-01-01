---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a72359699243d95c524a038d18b5b818323aeb4c7a3d0b4319175a0b15a1cd23
title: Product Selling Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_setup_psm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_psm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42096df5e066a6c760450303d3be00201269330079e559439ffc19b60ef456c0
description: Product selling models define how products are sold and billed. This is a Revenue Cloud concept that works in conjunction with Product Catalog Management to determine how products are structured, priced, and invoiced.
products:
  - Insurance
release: "264"
---
# Product Selling Model

Product selling models define how products are sold and billed. This is a Revenue Cloud concept that works in conjunction with Product Catalog Management to determine how products are structured, priced, and invoiced.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

See[Product Selling Models](https://help.salesforce.com/s/articleView?id=sales.subscription_management.htm&type=5&language=en_US) to understand its broader capabilities and configurations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note : The Evergreen product selling model isn’t supported in Agency Billing.

From an Agency Billing perspective, Product Selling Models are used to control how policy charges are invoiced over time. Agency Billing supports three Product Selling Models to cover all standard invoicing scenarios. To ensure full coverage of Agency Billing use cases, you must create three corresponding Product Selling Model records.

- The One Time product selling model is used when the entire policy is invoiced on a single invoice date. This model is appropriate for policies that don’t require installment-based billing. When creating this product selling model, select **One Time** as the Selling Model Type. The Pricing Term and Pricing Term Unit fields are not applicable for this model and can be left with their default values. You can activate the record during creation or activate it later when needed.
- The Term-Based Monthly product selling model is used when a policy is invoiced on a monthly basis. This model supports installment billing across the policy term. When creating this product selling model, select **Term-Defined** as the Selling Model Type, set the Pricing Term to **1**, and select **Month** as the Pricing Term Unit.
- The Term-Based Quarterly product selling model is used when a policy is invoiced quarterly. Similar to monthly billing, this model supports installment-based invoicing over the policy term but with a quarterly cadence. When creating this product selling model, select **Term-Defined** as the Selling Model Type, set the Pricing Term to **1**, and select **Quarterly** as the Pricing Term Unit.
- Together, these three product selling models ensure that Agency Billing supports one-time, monthly, quarterly, semi-annual, and annual invoicing scenarios consistently across all policies.