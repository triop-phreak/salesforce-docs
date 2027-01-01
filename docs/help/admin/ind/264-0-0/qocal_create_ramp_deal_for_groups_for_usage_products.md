---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ae2d32fd823fad053bd5cdd8b358beba5fd6df938c055019a291d4685588b97
title: Ramp Deals for Usage Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_create_ramp_deal_for_groups_for_usage_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_create_ramp_deal_for_groups_for_usage_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 672b9fd31359e405dba59f79bd7336279a508790ec45318205788aafce5cc521
description: Use ramp deals for groups for usage products to break down a long-term deal into smaller time-based segments.
products:
  - Revenue Cloud
release: "264"
---
# Ramp Deals for Usage Products

Use ramp deals for groups for usage products to break down a long-term deal into smaller time-based segments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license, the Revenue Cloud Advanced license, or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

Look at DataFlow, a software company that sells a data transfer service with tiered pricing based on usage. They want to offer a promotional deal to a new customer, GlobalCorp, for a three-year contract.

- Set Up Subscription: GlobalCorp signs a three-year subscription. The sales rep sets up a ramp deal with three annual group segments.
- Group Products: The rep creates a Data Transfer Services group containing usage products like inbound and outbound data transfer.
- Define Ramp Schedule: The rep defines the ramp schedule for the group, with each segment lasting one year.
    - Ramp 1 (Year 1): To attract GlobalCorp, DataFlow offers a 20% discount on all data transfer usage for the first year.
    - Ramp 2 (Year 2): The discount is reduced to 10% for the second year.
    - Ramp 3 (Year 3): Rating is done on the standard rate, and DataFlow includes a loyalty grant of 100 GB of data transfer at no additional cost, to encourage renewal.
- Billing: As GlobalCorp uses the service, usage management automatically applies the correct pricing for each year.

When you add a usage product to a ramp deal, the initial addition copies rates to all segments. After that, manage usage of products in ramp segments as follows.

  
| Action | Description | Considerations |
| --- | --- | --- |
| Rate Changes | Modify the rate of a usage product within a segment. | The initial product addition copies rates to all segments. However, subsequent modifications to a rate in a segment apply only to that specific segment—rate changes don't carry to other segments. |
| Binding Type Changes | Change the binding type per segment. | Changes to the binding type propagate across all segments with the same ramp identifier, because binding types are consistent for the entire deal. This propagation happens both forward and backward through the segments. |
| Grant Changes | Modify the grant quantity for a usage product within a segment. | The grant quantity can be changed on a per-segment basis. |