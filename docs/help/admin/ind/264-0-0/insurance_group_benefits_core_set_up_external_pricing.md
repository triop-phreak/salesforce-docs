---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b081d63bc4c954720b21017302d4cddc1f6d6f512facf24c586bc89e800e0f3a
title: Set Up External Pricing for Group Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_set_up_external_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_set_up_external_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e596ba95b18e2665c22c5fd1fcb0bbe9c78e56de529aaf96aaac154804bdf25
description: Configure a group benefit product to retrieve premium amounts from an external pricing service.
products:
  - Insurance
release: "264"
---
# Set Up External Pricing for Group Benefits

Configure a group benefit product to retrieve premium amounts from an external pricing service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Before you start:

- A named credential pointing to your external pricing service is configured in Salesforce Setup.
- An auto-launched flow exists that calls the external pricing Apex action, accepts pricing request data, and returns calculated premium amounts.

1. In Setup, verify that the named credential for your external pricing service is active.
2. In the Context Definition, map the STI variable `ProductPricingFlow__c` to `Product2.ExternalPricingFlow__c`.
3. Open the root group benefit product record.
4. In the `ExternalPricingFlow__c` field, enter the API name of the auto-launched flow.
5. Set the **Aggregation Mode**:
    - **Bottom-up**: Member and coverage premiums are calculated by the external engine and rolled up internally to the root product.
    - **Top-down**: The external engine returns pre-aggregated totals, which are mapped directly to the quote.
6. If the external engine returns annual rates that require proration, configure the proration flag to route amounts to the internal proration engine.
7. Save the product record.

External pricing is active for this product and is invoked during quoting, pre-enrollment, endorsement, renewal, cancellation, and reinstatement.