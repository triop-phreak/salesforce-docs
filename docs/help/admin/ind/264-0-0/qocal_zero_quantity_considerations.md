---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 711fea42d2c0e515229aa49dfb863595faaf60ec12a5d53db60d18a5cd6f2377
title: Zero-Quantity Quote Detail Lines Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_zero_quantity_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_zero_quantity_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 456dc641acbc5312b26696ce5e3f030f80951a0c8c325317eca15f7dc4552982
description: Zero-quantity quote detail lines appear when the lifecycle transaction state must be preserved even though the effective quantity for a period equals zero.
products:
  - Revenue Cloud
release: "264"
---
# Zero-Quantity Quote Detail Lines Considerations

Zero-quantity quote detail lines appear when the lifecycle transaction state must be preserved even though the effective quantity for a period equals zero.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

These instances create zero-quantity detail lines.

- When an amendment changes an attribute and reduces the quantity from the current value to zero.
- When an amendment shortens or extends the duration of an asset lifecycle.
- When you override the default renewal term and specify a custom start date instead of waiting for automatic renewal creation. In this case, the transaction sets the quantity to zero for the renewal period to represent a pause state rather than a complete cancellation.

## How to Interpret Zero-Quantity Detail Lines

- Amendment and renewal transactions can create detail lines that preserve lifecycle history across original and updated periods.
- Cancellation and repricing lines represent different lifecycle states, including valid zero-quantity periods.
- A zero-quantity period alone doesn't mean that the asset is permanently cancelled.
- Assetization records these transitions in asset state and action source data to maintain transaction continuity.