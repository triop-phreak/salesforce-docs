---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fa52015bfd30f1fa511a38848eb3659449dece1f8f9d0307e23989f4e2a7e2a
title: Configure Taxes and Fees for Group Benefit Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_configure_taxes_and_fees.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_configure_taxes_and_fees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d88f61bbb5a1254a62d4548368ff218e69fc3629a9c8b5814dbe0bb8e52b8dc6
description: Set the hierarchy level, calculation sequence, and lifecycle behavior for a surcharge on a group benefit product.
products:
  - Insurance
release: "264"
---
# Configure Taxes and Fees for Group Benefit Products

Set the hierarchy level, calculation sequence, and lifecycle behavior for a surcharge on a group benefit product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Before you start:

- Create the surcharge record and assign it to the product. See Create an Insurance Surcharge and Assign and Configure a Surcharge for a Product.

1. Open the group benefit product record.
2. In the Product Surcharges related list, open the surcharge you want to configure.
3. For **Hierarchy Level**, select where the surcharge applies:
    - **Root**: Applied at the policy level, rolled up from all coverage amounts.
    - **Group Census Member**: Applied per member.
    - **Coverage**: Applied per coverage within a member's plan.
4. For **Sequence Number**, enter a value that controls calculation order. Lower numbers execute first. Sequence numbers must be unique per product at the same hierarchy level.
5. Confirm the **Calculation Type** and provide the required value:
    - **Amount**: Enter the flat dollar amount.
    - **Percentage**: Enter the rate.
    - **Expression Set**: Select the pricing procedure that contains the rule-based logic.
6. To prorate this surcharge during mid-term endorsements, enable **Proration Allowed**.
7. To generate a refund for this surcharge on early cancellation, enable **Refund Allowed**.
8. For root-level surcharges, set **Associated with Root Plan**:
    - Enable to apply the surcharge across all policy participants.
    - Disable to apply the surcharge only to the individual member's root plan record.
9. Save the record.