---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67358c45ae82195e403040cbf8eddf2bcba256822c766952e968e70f4a0eb6b7
title: Considerations for Assets with Future-Dated Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_future_dated_order_amendments_important_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_future_dated_order_amendments_important_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89f26dd2f61b7e72db601b36528f4318acca20f32bb22832c2606e099e044b88
description: Keep these considerations in mind when amending, renewing, canceling, transferring, or swapping assets with future-dated changes.
products:
  - Revenue Cloud
release: "264"
---
# Considerations for Assets with Future-Dated Changes

Keep these considerations in mind when amending, renewing, canceling, transferring, or swapping assets with future-dated changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

- You can't renew an asset that already has a pending future-dated renewal. Only one pending future-dated renewal is allowed per asset at a time, blocking subsequent multi-term renewals until the pending renewal's start date passes.
- You can’t amend, renew, or cancel before a future asset state period on ramp deals.
- To renew a ramped asset early through the application or API, select **Create a Ramp Schedule** on the renewal quote. Early renewal with ramp schedules is supported only for bundles where all child products are term-defined; bundles containing one-time or evergreen child products can't be renewed early with ramp schedules. On early-renewal quotes, the Start Date and End Date fields on the ramp schedule are locked and can't be edited in the application or through the Edit Ramp Schedule action.
- You can’t use derived-pricing products (DPP) for future-dated ARC transactions. If the amended date results in a future-dated change, you can’t add DPP assets to a future-dated transaction or select a DPP asset.
- You can’t amend a usage-based product with a future-dated and back-dated change.
- You can’t reduce the quantity (over-reduce) beyond the quantity between the quote line item’s start and end dates.
- You can’t use a rollback amendment to roll back a future-dated amendment change.
- You can amend a future-dated order with products that have Constraint Modeling Language rules set up. However, the amendment doesn’t conform to all the rules.