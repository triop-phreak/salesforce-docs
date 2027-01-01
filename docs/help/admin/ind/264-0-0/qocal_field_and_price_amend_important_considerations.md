---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdcc45758b241eb40e6c0103c8393c6814fd301fbb57c1b0ca1a9a2c9f037df5
title: Field and Price Amendment Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_field_and_price_amend_important_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_field_and_price_amend_important_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1ee0084fa18d3ad10fe9b66b3ef9825f84a62b5b2d7d46aca683f8927fc82ef
description: Familiarize yourself with the specific requirements for using Field Amendments and Price Amendments to update asset details and adjust pricing effectively. Understanding these technical mappings and supported fields helps you accurately reflect amendments in asset state periods (ASPs) and audit trails.
products:
  - Revenue Cloud
release: "264"
---
# Field and Price Amendment Considerations

Familiarize yourself with the specific requirements for using Field Amendments and Price Amendments to update asset details and adjust pricing effectively. Understanding these technical mappings and supported fields helps you accurately reflect amendments in asset state periods (ASPs) and audit trails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Implementation Considerations

The Field Amendments feature supports bundles, derived pricing products (DPPs), and usage-based products. Note these technical requirements for field mapping and behavior.

- Identification of changes: The feature identifies field amendment differences by comparing field values on the quote line item (QLI) or order item (OI) against the ASP.
- ASP versioning: ASPs created before Winter ’26 have field value differences between the Asset Action Source (AAS) and the ASP. This discrepancy results in creation of field amendment actions for line items, even without manual changes.
- Value sourcing: During amend, renew, or cancel (ARC) actions, the transaction pulls field values from the ASP record. However, the QLI Legal Entity field maps to and gets its value from the AAS field for ARC actions. The system references non-custom field values, including the start date, from the most recent AAS.
- Discount and DiscountAmount ASP fields: These fields store the line item discount percentages and discount amounts, and updates to their values are processed as additive discounts that convert the line into a field amendment. Because the Discount field on the Asset State Period record is system-managed and disabled in Context Definition mapping, it can't be mapped to the Discount field on the Sales Transaction Item node. Additionally, initial new-sale quote line discount percentages don't automatically carry over as percentage discounts on amend or renew quote lines; to preserve negotiated net pricing, set Pricing Source to Last Transaction on the asset.

## Supported Fields

These fields are supported for Field Amendments and Price Amendments.

 
| Feature | Supported Fields |
| --- | --- |
| Field Amendments | Billing Frequency, Legal Entity, Uplift Percent, Uplift Policy |
| Price Amendments | Custom Fields, Discount Amount, Discount Percent, Sales Price, Unit Price |

## Price Amendment Behaviors

- Product Support: Price Amendments work on bundles and usage-based products. However, you can't set a new Sales Price or Unit Price for usage-based products.
- Derived Pricing: You can use Price Amendments for a derived pricing product (DPP) when a contributing product's price changes. Existing DPP pricing behavior remains unchanged.
- Quote Line Detail: When you perform a price amendment, the system creates Quote Line Detail records and clears the Input Unit Price or Sales Price, and Net Unit Price fields on the Quote Line Items.
- Ramped Assets and Price-Only Changes: Price-only discount adjustments without a quantity change aren't supported on ramped assets using standard quantity-delta quote lines and can produce negative discount values. Adjust pricing directly on the specific future ramp segment instead.