---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5fe4a5659fd23d3a38031fdd27573be8bd819647287610ab6391ce54e7b59aa
title: Amendment, Renewal, and Cancellation Scenarios
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_amendment_renewal_cancellation_scenarios.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_amendment_renewal_cancellation_scenarios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f78ed132e9bce16999b16606ae1741a1c2f1f874b7c34865ff0810771576b540
description: Explore complete amendment, renewal, and cancellation examples from the initial asset state through order decomposition, fulfillment, and billing.
products:
  - Revenue Cloud
release: "264"
---
# Amendment, Renewal, and Cancellation Scenarios

Explore complete amendment, renewal, and cancellation examples from the initial asset state through order decomposition, fulfillment, and billing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

These example scenarios are for admins and business users who want to understand how amendments, renewals, and cancellations flow end-to-end across Revenue Cloud. Each scenario traces a single lifecycle action from start to finish. You learn how the asset changes, what quotes, orders, and order products are created, how decomposition and fulfillment process the request, and the resulting billing and asset states.

Unlike setup documentation, which explains how to configure each feature independently, these scenarios show how configured features work together during real business operations.

## Prerequisites

To use these example scenarios, you need:

- An org with Revenue Cloud configured with a complete product catalog, pricing, order orchestration, and billing components.
- A working knowledge of how quotes, orders, assets, order fulfillment, and billing operate in Revenue Cloud.

To build or refresh this knowledge, complete these Trailhead badges:

- [Efficient Sales with](https://trailhead.salesforce.com/content/learn/modules/efficient-sales-with-revenue-cloud) Revenue Cloud
- [Asset Lifecycle Management with](https://trailhead.salesforce.com/content/learn/modules/asset-lifecycle-management-with-revenue-cloud) Revenue Cloud
- [Billing Basics in](https://trailhead.salesforce.com/content/learn/modules/billing-basics-in-revenue-cloud) Revenue Cloud

These examples cover common amendment, renewal, and cancellation scenarios. Adapt and expand them to meet your company's needs.

- **[Quantity Amendment Example](https://help.salesforce.com/s/articleView?id=ind.qocal_quantity_amendment_example.htm&release=264.0.0&type=5)**  
    Explore a quantity increase (upsell) to see how the updated asset, fulfillment, and billing schedule reflect the change.
- **[Subscription Renewal Example](https://help.salesforce.com/s/articleView?id=ind.qocal_subscription_renewal_example.htm&release=264.0.0&type=5)**  
    Trace an asset renewal to see how a new subscription term is established.
- **[Asset Cancellation Example](https://help.salesforce.com/s/articleView?id=ind.qocal_asset_cancellation_example.htm&release=264.0.0&type=5)**  
    Trace an asset cancellation to see how the asset is retired and billing stops.
- **[Asset Swap Example](https://help.salesforce.com/s/articleView?id=ind.qocal_asset_swap_example.htm&release=264.0.0&type=5)**  
    Trace a product swap to see how Revenue Cloud replaces one lifecycle-managed asset with another and orchestrates both sides of the change.