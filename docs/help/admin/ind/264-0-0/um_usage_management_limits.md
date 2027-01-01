---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cae9d162319b123f676fef3ad03d553c8851bd2c2e00886a1795c9f7c8650f9
title: Usage Management Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_usage_management_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_usage_management_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 186ae8a070cf7fec1f62a17cd19b6f422bf9c77410581ae7eebe513dda7081bb
description: Before you plan and set up usage management, sell consumption-based products, or process their consumption, review the supported limits and features.
products:
  - Revenue Cloud
release: "264"
---
# Usage Management Limits

Before you plan and set up usage management, sell consumption-based products, or process their consumption, review the supported limits and features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

## Usage Selling

- A quote or an order can have up to:
    - 200 quote line items or order items
    - 200 quote line item rate card entries
    - 800 quote line item rate adjustments
- Usage Management doesn't support selling usage-based products as part of a product bundle.
    - You can't add a usage-based product as a child component within a bundled product. For example, adding a usage-based API consumption product as part of a software bundle.
    - You can't configure a usage-based product as the parent product of a bundle. For example, creating a bundle where the main product tracks consumption.
    - To sell multiple usage-based products together, add them as separate line items on the same quote or order rather than bundling them into a single product.
    - You can sell usage-based and non-usage products in the same order, but they must be separate line items.
- Usage Selling doesn’t support these Transaction Management features:
    - Evergreen or onetime anchor products
    - Early renewals for ramp and non-ramp assets are supported for Usage Selling, but not for Consumption Management.
    - Renewals of expired assets is supported for Usage Selling, but not for Consumption Management.
    - Start-date amendments, including pulling in or pushing out the start date
    - End-date amendments
    - Account and asset transfers
    - Amendment of a usage-based product with a future-dated and back-dated change.
    - Upgrades, downgrades, and swaps
    - Backdated amendments, renewals, and cancellations
    - Amendment rollbacks
    - Revival of canceled assets
    - Pausing and resuming assets

## Ramp Deals for Usage-Based Products

When setting up or managing ramp deals for usage-based products, keep these limitations in mind.

- Compound uplifts aren’t supported for usage-based products.
- The Group Ramps support matrix supports only term-defined standard usage..
- You can’t modify start or end dates during amendments on usage ramp schedules. You can only clone them.
- For details on per-segment rate and grant behavior, binding type propagation across segments, grant forfeiture, and proration, see [Ramp Deals for Usage Products](https://help.salesforce.com/s/articleView?id=ind.qocal_create_ramp_deal_for_groups_for_usage_products.htm&language=en_US), [Considerations for Ramp Deals](https://help.salesforce.com/s/articleView?id=ind.qocal_considerations_ramp_deals.htm&language=en_US), and [Usage Selling Assets Considerations](https://help.salesforce.com/s/articleView?id=ind.qocal_considerations_usage_selling.htm&language=en_US).

## Amendments, Renewals, and Cancellations (ARC) for Usage-Based Products

When amending, renewing, or canceling usage-based assets, keep these constraints in mind

- Ramped usage-based products don’t support backdated or future-dated amendments, renewals, or cancellations, so you must use today’s date. See [Usage Selling Assets Considerations](https://help.salesforce.com/s/articleView?id=ind.qocal_considerations_usage_selling.htm&language=en_US).
- Early renewal for usage-based ramped assets requires Revenue Cloud Advanced and isn't supported on Revenue Cloud Billing. It works only for term-defined usage assets, and expired usage ramp segments renew as non-ramp segments. See [Early Renewal of Ramped Assets](https://help.salesforce.com/s/articleView?id=ind.qocal_early_renewal_of_ramped_assets.htm&language=en_US).
- Transaction Rollback applies only to non-ramp, non-usage assets. See [Amendment, Renewal, and Cancellation Constraints](https://help.salesforce.com/s/articleView?id=ind.qocal_amendment_renewal_and_cancellation_constraints.htm&language=en_US) for more information.

## Consumption Management

Consumption Management requires Usage Selling and has the same Usage Selling limitations. In addition, Consumption Management has these limitations:

- Consumption Management objects don’t support creating records in Data Cloud.
- Consumption Management doesn’t support processing of data from monetary and quantity commitment products.