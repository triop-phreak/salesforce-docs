---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a127f25183cdfb890baaf4525092b442da24a5aa0bb40fd0e59b355302d18239
title: Transaction Management Standard Invocable Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/invocable-actions/qoc-invocable-actions-parent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/qoc-invocable-actions-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16f58bf9beeb9ffb7d542e96896938e8fc85f5bbe108d232f03d038004fa67aa
products:
  - Revenue Cloud
---

# Transaction Management Standard Invocable Actions

Learn more about the standard invocable actions available with Transaction Management.

-   **[Create Contract Action](https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-create-contract-from-quote.md)**  


    Create a contract from a specific quote record.

-   **[Create or Update Asset From Order Action](https://developer.salesforce.com/docs/revenue/asset-lifecycle/invocable-actions/actions-obj-create-update-asset-from-order.md)**  


    Create an asset for each order item in the specified order. New assets are created for a new order. Modify existing assets for change order requests, such as a renewal or a cancellation.

-   **[Create or Update Asset From Order Item Action](https://developer.salesforce.com/docs/revenue/asset-lifecycle/invocable-actions/actions-obj-create-update-asset-from-order-item.md)**  


    Create assets from individual order items within an order. Track assets after the individual line items of an order reach a certain stage in their lifecycle, such as submitted, fulfilled, or provisioned. If the order item is part of a renewal, an amendment, or a cancellation, existing assets are changed.

-   **[Create Order From Quote Action](https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-create-order-from-quote.md)**  


    Create a draft order from a quote record.

-   **[Create Orders From Quote Action](https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-create-orders-from-quote.md)**  


    Create multiple orders from a single quote instead of a single order, ensuring easier order management and fulfillment operations.

-   **[Deep Clone Sales Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-deep-clone-sales-transaction.md)**  


    Clone a quote or an order, including full object graph with related objects, selected lines, or selected groups.

-   **[Get Renewable Assets Summary Action](https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-get-renewable-assets-summary.md)**  


    Retrieve details about renewable assets in a given order. You can use this information to create renewal opportunities.

-   **[Initiate Amendment Action](https://developer.salesforce.com/docs/revenue/arc/invocable-actions/actions-obj-amend-assets.md)**  


    Initiate and execute the amendment of an asset.

-   **[Initiate Cancellation Action](https://developer.salesforce.com/docs/revenue/arc/invocable-actions/actions-obj-cancel-assets.md)**  


    Initiate and execute the cancellation of an asset.

-   **[Initiate Renewal Action](https://developer.salesforce.com/docs/revenue/arc/invocable-actions/actions-obj-renew-assets.md)**  


    Initiate and execute the renewal of an asset.

-   **[Initiate Rollback on Last Action](https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-initiate-rollback-last-action.md)**  


    Initiate the reversal of the last action on an asset to rectify any transactional errors or to meet changing business requirements.

-   **[Initiate Transfer Action](https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-initiate-transfer.md)**  


    Transfer an asset or multiple assets from one account to another.

-   **[Sync Quote to Opportunity Action](https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-sync-quote-opportunity.md)**  


    Sync quote line items to the matching opportunity line items so that forecasts stay up to date.


**See Also**  


-   [*Actions Developer Guide*: Overview](https://developer.salesforce.com/docs/atlas.en-us.api_action.meta/api_action/actions_intro_overview.htm)
-   [*REST API Developer Guide*: Invocable Actions Standard](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_actions_invocable_standard.htm)

