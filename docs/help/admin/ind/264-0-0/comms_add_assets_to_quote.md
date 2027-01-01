---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fce56da959cb76b0ac27ea9982c50106b43f5785a00541f80cd847755a14a2e
title: Add Assets to a Quote in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_add_assets_to_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_add_assets_to_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da97db9a2413d5b693c8197177df520838e7e7353c85483c3ad5da148df1e230
description: Select assets in the asset viewer and add them to new or existing quotes of the business account. Edit, delete, or remove assets as needed.
products:
  - Communications
release: "264"
---
# Add Assets to a Quote in Enterprise Sales Management (Managed Package)

Select assets in the asset viewer and add them to new or existing quotes of the business account. Edit, delete, or remove assets as needed.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Standard user permissions that grant the ability to access the Enterprise Sales App and manage quotes are required.

1. From a business account, click the **Asset** subtab.
2. In the asset viewer, make your selections.
3. From ![The actions menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/actions_icon_esm.png), select **Add Assets to Quote**.
4. To create a quote, select **New Quote**, and then enter the quote details. To use an existing quote, select **Existing Quote**, and start typing its name. Select the quote from the suggestions that appear.
5. Click **Save & Continue**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note When you create final orders, service accounts are created for locations, and subscriber accounts are created for subscribers—if the accounts don't already exist for both.

Quote members are associated with their respective quote line items that are created from assets and are read-only. Duplicate quote members aren't created if multiple assets belong to the same account. If an asset added to the quote has linear relationships, then Quote Product Relationship records are created and the status of these records appears as Existing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note Standard QLI validation doesn't run in the Asset-to-Quote flow, so automated product relationship rules, such as auto-add, auto-remove, and exclusions, aren't applied. Manually verify the quote to confirm all required products and dependencies are included.

- **[Add Assets with Linear Relationships to Quote](https://help.salesforce.com/s/articleView?id=ind.comms_add_assets_to_quote.htm&release=264.0.0&type=5)**  
    Select a target asset and its linked assets for Move, Add, Change, and Delete (MACD) operations.
- **[Add Products with Linear Relationships to Quote from the Summary Tab](https://help.salesforce.com/s/articleView?id=ind.comms_add_assets_to_quote.htm&release=264.0.0&type=5)**  
    If you omitted to add certain related products to a quote when you added assets from the asset viewer to the quote, then you can add these related products to the quote from the Summary tab later.
- **[Add Assets from Enterprise Quote Interface](https://help.salesforce.com/s/articleView?id=ind.comms_add_assets_to_quote.htm&release=264.0.0&type=5)**  
    Add assets directly to Enterprise quotes from the quote interface. This method provides a streamlined workflow and prevents the addition of duplicate assets.
- **[MACD Workflow Optimization](https://help.salesforce.com/s/articleView?id=ind.comms_add_assets_to_quote.htm&release=264.0.0&type=5)**  
    Prevent unnecessary status changes on asset line items during Move, Add, Change, Delete (MACD) processes in Enterprise Sales Management.
- **[Asset to Quote Optimization for Large Datasets](https://help.salesforce.com/s/articleView?id=ind.comms_add_assets_to_quote.htm&release=264.0.0&type=5)**  
    Improve performance for Asset to Quote operations that involve complex product structures or large datasets in Enterprise Sales Management (ESM). This performance setting applies to both Industries CPQ and ESM.

#### See Also

- [Set Limit for Bulk Movement of Assets](https://help.salesforce.com/s/articleView?id=ind.comms_config_limit_for_bulk_movement_of_assets.htm&release=264.0.0&type=5 "Adjust settings to control the number of assets that can be processed together when adding them to a quote.")
- [Preserve Asset Status During Metadata Updates](https://help.salesforce.com/s/articleView?id=ind.preserving_asset_status_during_metadata_updates.htm&language=en_US)

## Add Assets with Linear Relationships to Quote

Select a target asset and its linked assets for Move, Add, Change, and Delete (MACD) operations.

For example, you may want to add related (linked) assets to the quote and optionally perform MACD operations on them. Additionally, you sometimes want to add the assets that the current asset is considered as a related (linked) asset for and optionally perform MACD operations on them.

For a review of MACD operations, see [Asset-Based Ordering](https://help.salesforce.com/s/articleView?id=ind.comms_asset_based_ordering.htm&type=5&language=en_US).

1. From an account, click the **Asset** subtab to access the asset viewer.
2. From the Displaying menu, select **Product Relationship**.
3. Select the assets that you want to add to the quote.
4. To select related (linked) assets also, in the Related Asset column for an asset, click the preview icon ![preview icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/preview_icon_esm_246.png).
    
    The Select Linked Assets for MACD window shows all linear relationships that involve the current asset and other assets.
5. Select one of these options under Relationship Category to view the assets that you can add to the quote:
    
    - All Relationships
    - Target Asset Relies on Asset
    - Asset Relies on Target Asset
    
    You can also search for related assets.
6. In the Add for MACD column, turn on **Add for MACD**.
7. Save your changes.
8. After you make your selections, add the assets to the quote.

## Add Products with Linear Relationships to Quote from the Summary Tab

If you omitted to add certain related products to a quote when you added assets from the asset viewer to the quote, then you can add these related products to the quote from the Summary tab later.

1. From the Displaying menu, select **Product Relationship**.
2. Click the edit icon ![edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/edit_icon.png) for an asset.
    
    The Edit Product Relationships window shows all linear relationships that involve the current asset and other products.
3. Select the product that you want to add to the quote.
    
    This action links the product to the current asset.
4. In the Add for MACD column for this product, turn on **Add for MACD** to add this product to the quote.
5. Save your changes.

## Add Assets from Enterprise Quote Interface

Add assets directly to Enterprise quotes from the quote interface. This method provides a streamlined workflow and prevents the addition of duplicate assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Standard user permissions that grant the ability to access the Enterprise Sales App and manage quotes are required.

1. Go to the quote page.
2. Click **Configure Enterprise Quote**.
3. In the toolbar, click **Add Assets**.
4. Add assets to the quote.
    1. To locate specific assets quickly, in Search assets, enter a part of the asset name, and press Enter.
        
        The list shows assets with matching names.
    2. To avoid adding duplicate assets, control the visibility of the assets already added to the quote. Turn on the toggle near the search field to show the assets already added alongside the assets that aren't yet added. Turn the toggle off to show only the assets that aren't yet added.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
        
        Note This toggle is unavailable if **Assets Added to Quote** or **Assets Not Added to Quote** is selected in the View By picklist.
    3. To group the assets, select the View By option.
    4. To further filter the assets based on criteria such as product relationships, select the Displaying option.
    5. Select the assets that you want to add to the quote.
    6. Click **Add**.
        
        The system begins adding the selected assets to the quote.
5. Monitor the addition process.
    
    - If you added a small number of assets (below the limit set by your administrator), they're added to the quote immediately (synchronous processing).
    - If you added a large number of assets (at or above the limit set by your administrator), they are processed in the background (asynchronous processing). You receive a notification when the process is complete.

The Summary tab on the Enterprise quote shows the new assets.

#### See Also

- [Set Limit for Bulk Movement of Assets](https://help.salesforce.com/s/articleView?id=ind.comms_config_limit_for_bulk_movement_of_assets.htm&release=264.0.0&type=5 "Adjust settings to control the number of assets that can be processed together when adding them to a quote.")

## MACD Workflow Optimization

Prevent unnecessary status changes on asset line items during Move, Add, Change, Delete (MACD) processes in Enterprise Sales Management.

You can configure the MACDLineItemActionStatus flag in Industries CPQ to preserve the Existing status when MACD rules update attribute properties without altering the actual values.

When MACD rules update attribute properties, such as read-only flags, the system distinguishes between data and metadata updates. Value modifications trigger a Change status, while property updates retain the Existing status. This distinction results in cleaner quotes, reduces processing overhead for enterprise orders, and helps downstream systems focus on impactful data adjustments.

## Asset to Quote Optimization for Large Datasets

Improve performance for Asset to Quote operations that involve complex product structures or large datasets in Enterprise Sales Management (ESM). This performance setting applies to both Industries CPQ and ESM.

You can configure the IsAssetToQuoteForLargeDataSetSupported flag in Industries CPQ to enable optimized processing when converting assets to quotes at scale.

When this flag is set to True, the system applies an optimized processing path designed to handle high-volume asset structures efficiently. This approach reduces processing overhead, prevents timeouts during complex conversions, and ensures accurate quote generation even when large or deeply nested product configurations are involved.