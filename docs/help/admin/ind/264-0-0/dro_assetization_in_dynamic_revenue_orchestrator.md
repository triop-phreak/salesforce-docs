---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 130be5ae57caa996668df5bc91724219e3b2c3c8200927dc07cf5ba7c2d96265
title: Fulfillment Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_assetization_in_dynamic_revenue_orchestrator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_assetization_in_dynamic_revenue_orchestrator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0eaf13140c95b951561788955633d6eb5763880bb88010510ff417d53333b36
description: After an order is fulfilled, order line items and fulfillment order line items are converted to Salesforce assets.
products:
  - Revenue Cloud
release: "264"
---
# Fulfillment Assets

After an order is fulfilled, order line items and fulfillment order line items are converted to Salesforce assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Order line items are the items that customers order, such as phone or internet service. Fulfillment order line items are the products that order line items decompose into, such as a network interface controller. Upon fulfillment, order line items become Assets and fulfillment order line items become Fulfillment Assets.

- Assets are created from order line items. View them on the Assets tab of the relevant Account page.
- Fulfillment assets are created from fulfillment order line items. View them in the Fulfillment Asset section of the Related tab on the relevant Account page. If the Fulfillment Asset section doesn't appear, edit the layout for that page.

Commercial assetization creates or updates assets from order line items. Technical assetization creates or updates fulfillment assets from fulfillment order line items. At plan completion, Dynamic Revenue Orchestrator (DRO) starts commercial assetization and then technical assetization. If commercial assetization doesn't complete, see [Retry Assetization for a Dynamic Revenue Orchestrator Order](https://help.salesforce.com/s/articleView?id=ind.dro_retry_assetization_for_an_order.htm&release=264.0.0&type=5 "If assetization doesn't complete after fulfillment, fix the cause of the failure and invoke the Create or Update Asset from Order action. The action retries commercial assetization for the order and starts technical assetization to create or update its fulfillment assets."). For order line items that convert to assets at a staged assetize step instead of at plan completion, see [Staged Assetize Step](https://help.salesforce.com/s/articleView?id=ind.dro_staged_assetize_step.htm&release=264.0.0&type=5 "Use a staged assetization step to assetize standalone products or product bundles while other order line items are in process.").

After assetization, the order's Orchestration Submission Status field shows one of these values.

 
| Orchestration Submission Status | Description |
| --- | --- |
| **Assetization Failed** | Commercial or technical assetization didn't complete successfully. |
| **Completed** | The fulfillment plan, commercial assetization, and technical assetization completed successfully. |

Dynamic Revenue Orchestrator reconciles fulfillment assets every 24 hours. It adjusts the quantity and validity of fulfillment assets based on the quantities of related assets and the asset state periods. If a technical product that is related to a fulfillment asset has fulfillment quantity calculation method set to **Always one**, the quantity field in the fulfillment asset is always one, regardless of the related asset quantities. If the calculation method is set to **Aggregate**, the quantity field in the fulfillment asset is the sum of the related asset quantities.

## Fulfillment Asset Inactivation

When a fulfillment order line item's action is Cancel during order decomposition, DRO doesn't cancel the related fulfillment asset right away. Instead, DRO deactivates only the specific links between the fulfillment asset and the related assets whose order line items have the Cancel action. DRO deactivates a link when either of these conditions is true.

- The related asset's asset state period is outside the current time.
- The related asset's order line item action is Cancel, and DRO no longer uses that link to derive the fulfillment asset because a different decomposition rule now qualifies for that asset instead. In this case, DRO permanently deactivates the link, and it doesn't reactivate.

This reconciliation job also evaluates the fulfillment asset. It marks the fulfillment asset inactive only after all its links to related assets are inactive.

This inactivation behavior applies to ramped and non-ramped fulfillment assets that don't use time-awareness (time-agnostic fulfillment assets). For fulfillment assets that use time-awareness, see [Order Decomposition With Time-Awareness](https://help.salesforce.com/s/articleView?id=ind.dro_time_aware_fulfillment.htm&release=264.0.0&type=5 "Manage complex, multi-year subscription lifecycles by using time-awareness in fulfillment assets. Instead of using a static snapshot of an asset, time-awareness aligns orchestration with the effective dates of each change, so that additions, cancellations, and renewals of backdated and future-dated orders update only the assets that change in that period.").

#### See Also

- [Retry Assetization for a Dynamic Revenue Orchestrator Order](https://help.salesforce.com/s/articleView?id=ind.dro_retry_assetization_for_an_order.htm&release=264.0.0&type=5 "If assetization doesn't complete after fulfillment, fix the cause of the failure and invoke the Create or Update Asset from Order action. The action retries commercial assetization for the order and starts technical assetization to create or update its fulfillment assets.")