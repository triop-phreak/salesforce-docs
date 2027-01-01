---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa5a20c9245aad0d319f1eeec3a81ea9b7a958c09ab35468e6678574822ce08c
title: Enterprise Sales Management Guardrails and Application Constraints (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_application_constraints_ent_sales_mgmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_application_constraints_ent_sales_mgmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa7a7c04015957c9c48acf15be9cf2940fdc584737bfc7c133b09edc17dd07b8
description: Stay within the tested volume limits for locations, quotes, orders, MACD, and carts when using Standard Cart APIs in Enterprise Sales Management so large jobs finish reliably.
products:
  - Communications
release: "264"
---
# Enterprise Sales Management Guardrails and Application Constraints (Managed Package)

Stay within the tested volume limits for locations, quotes, orders, MACD, and carts when using Standard Cart APIs in Enterprise Sales Management so large jobs finish reliably.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Enterprise Sales Management.</td></tr></tbody></table>

When you plan large-scale quoting, ordering, and subscriber onboarding in ESM using Standard Cart APIs, stay within recommended volumes. Admins can use the limits to size batches and schedule long-running jobs. Users can use them to know how much to select or upload at one time. If you exceed a limit, the operation often fails with a payload, heap, CPU, or query-row error.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note The maximums are the tested limits for the operation and the data shape in each section. The durations are the run times those tests recorded. The same operation takes a different amount of time with a different configuration, setup, data volume, or other conditions in the environment. A longer or shorter run time doesn’t change the tested maximum. Use a duration as an observed test result, not as a promised completion time.

## How Volume Limits Work

Unless a section says otherwise, the quote and order figures in this topic were measured on a quote with line items from a bundle product. The bundle has 20 line items and five attributes: three picklist attributes and two text attributes.

The recommended maximums are the highest volumes that completed reliably in those tests. Times vary with org load, custom metadata, and bundle shape. Treat the times as planning estimates, not service-level commitments.

A quote can contain up to 100,000 line items. Creating a quote with a 20-line-item bundle product added to 2,500 locations takes about 55 minutes, and adding it to 5,000 locations takes about 1 hour 45 minutes.

## Location and Subscriber Limits

Use these limits when you upload, view, select, group, or assign products to locations.

- **Upload locations.** Upload up to 5,000 locations in a single CSV file. If the file is larger, the Aura client returns an error because the request payload exceeds the 4 MB Aura input limit.
- **View locations.** View up to 40,000 locations in the Locations tab. A larger list fails with an Apex heap size exceeded error. Check the list for duplicate locations.
- **Select locations.** Select up to 20,000 locations as a safe maximum with Select All in the Locations tab. Selecting more than 25,000 locations triggers an Apex heap size exceeded error.
- **Assign products to locations.** Assign a product to 5,000 selected locations in one operation. You can select up to 20,000 locations, but only 5,000 carry through to Summary. The effective limit for downstream operations is 5,000 locations.
- **Map locations to a group.** Map up to 3,000 locations to a single group. A larger group fails with an Apex CPU time limit exceeded error.

## Quote and Order Limits

Quote and order operations share the same 20-line-item bundle baseline. Larger bundles reduce how many root line items you can process in one request.

**Bulk Edit**

Bulk Edit updates one attribute across 20 lines of a bundle in about 2 hours and 15 minutes on a quote with 50,000 quote line items and 2,500 root line items (20 × 2,500).

**Bulk Inline Attributes**

When applying bulk inline attribute updates to a 50,000-line quote containing 20-line bundles, select up to 200 root line items to edit up to five attributes. Processing this maximum selection takes about 20 minutes.

Request payload size (character count), not row count, is the limiting factor. The maximum number of rows depends on bundle size and the number of attributes you edit.

Each value is sent twice (newValues and labelValues). Estimate payload size with this guideline:

_Payload ≈ rows × \[~190 + for each edited attribute: 2 × (attribute name length + value length + 6)\] characters._

- About 130,000 characters is a safe guideline.
- Around 165,000 characters, results vary. The operation can fail with a heap or timeout error, depending on org load.
- Example: A 20-line-item bundle with 5 attributes edited is about 650 characters per root line item, so about 200 roots is safe.

Smaller bundles, such as a 2-line-item bundle, allow proportionally more rows.

**Bulk Apply Adjustment**

Bulk Apply Adjustment applies a one-time or recurring discount to the selected line items. The limit is the character count of the selected quote line item IDs. Keep the total length of the quote line item IDs within 132,000 characters on the `itemstoProcessList` parameter.

- On root line items only, the adjustment takes about 40 minutes for a quote with 2,500 root line items (2,500 × 20 = 50,000 quote line items).
- On root and child line items, the adjustment takes about 25 minutes for 200 root line items (200 × 20 = 4,000 quote line items).

**Quote Limits for Clone Quote and Bulk Delete**

Use these limits when you clone a quote or process bulk delete operations.

- **Clone Quote.** Cloning a quote with 2,500 root line items in a 20-line-item bundle (20 × 2,500 = 50,000 quote line items) takes about 42 minutes. Cloning a quote with 100,000 quote line items takes about 1 hour 8 minutes.
- **Bulk Delete.** Bulk Delete is supported at 2,500 root line items × 20 = 50,000 quote line items. At 5,000 root line items × 20 = 100,000 quote line items, the operation fails with the error "Too many query rows: 60001." For a quote with 1 root line item, Bulk Delete is supported up to 30,000 quote line items. Beyond 30,000, the operation fails with a "Too many query rows: 60001" error.

**Summary Page and Grouping Limits**

Use these limits when you group items or select items on the Summary page.

- **Select All in Summary.** Selecting all items on the Summary page is supported up to 30,000 quote line items. Beyond 30,000 quote line items, a CPU limit exception occurs.
- **Grouping.** Grouping items anywhere in a quote (for example, using View By on the Summary page) is supported up to 2,000 records. Exceeding this threshold triggers an Apex limitation.

## Order Creation and Submission Limits

Order creation and submission times depend on Communications Cloud custom metadata settings.

The serial baseline uses these values:

- `ESMCreateSubOrdersInBatch = false`. When true, ESM creates sub-orders in batch Apex jobs instead of a single transaction.
- `ESMCreateSubOrdersInParallel = false`. When true, ESM creates sub-orders concurrently.
- `ESMSubmitSubOrdersInParallel = false`. When true, ESM submits sub-orders concurrently.

With the serial baseline and 50,000 quote line items, Create Final Orders takes about 20 minutes and Submit Orders takes about 1 hour 18 minutes.

With `ESMCreateSubOrdersInBatch`, `ESMCreateSubOrdersInParallel`, and `ESMSubmitSubOrdersInParallel` all set to true and a batch size of 20, Submit Orders on 50,000 quote line items takes about 33 minutes.

**Orders with Groups.** When submitting orders with groups, setting `ESMCreateSubOrdersInBatch` to 3 or 5 for 50,000 quote line items takes about 55 minutes.

**Database and Query Row Limitations**

Large-scale operations, such as database queries fetching callout item data or catalog lookups, are bound by the standard Salesforce governor limit of 50,000 query rows. If an unfiltered query is executed, callout items can get stuck in a 'Ready' status and throw the error: `System.LimitException: Too many query rows: 50001`. Always include a selective or restrictive `WHERE` clause to filter database queries.

**Suborder Guardrails**

Use these limits to size sub-orders in Enterprise Sales Management.

- **Line Items per Suborder.** Keep the number of line items under a single suborder within 1,000.
- **Suborders per Quote or Order.** The maximum number of suborders per submitted quote or order is 10,000.

## MACD Limits

These observations apply to move, add, change, and disconnect (MACD) operations initiated from Asset Viewer or the Summary page onto a quote, based on a 20-line-item bundle shape (20 × 1,000 = 20,000 quote line items).

**Bulk MACD from Summary**

- **Select assets.** From Asset Viewer or from Summary to Quote, select assets for one journey up to 20,000 quote line items (20 × 1,000). Selecting a large number of items can prevent the interface from loading. If that happens, reduce your selection size.
- **Bulk Move.** Bulk Move supports up to 20,000 quote line items (20 × 1,000) and takes about 2 hours 30 minutes. A larger selection fails with an Apex heap size exceeded error.
- **Bulk Change of Plan.** Bulk Change of Plan supports up to 20,000 quote line items (20 × 1,000 root assets) and takes about 3 hours. A larger selection fails with an Apex heap size exceeded error.
- **Bulk Disconnect.** Bulk Disconnect supports up to 20,000 quote line items (20 × 1,000 root assets) and takes about 1 hour.
- **Single MACD operations.** These limits apply to the number of root assets already in Summary when you run a single (non-bulk) operation.
    
    - Single Move: 30,000 quote line items (20 × 1,500 root assets)
    - Single Change of Plan: 20,000 quote line items (20 × 1,000 root assets)
    - Single Disconnect: 30,000 quote line items (20 × 1,500 root assets)

## Cart Limits

Cart limits differ for one bundle and for several bundles of 20 line items.

- **Preview Cart.** Accepts 200 line items that include 10 attributes on a single bundle.
- **Working Cart.** Accepts 200 line items on that same single bundle.
- **Several bundles.** For 25 bundles of 20 line items, each cart accepts 500 line items (25 × 20).
- **Cart clone.** A cart clone with No Response Needed set to true supports 160 line items that include 10 attributes on a single bundle. That clone supports 500 line items from 25 bundles of 20 line items.

#### See Also

- [Salesforce Industries CME Application Constraints](https://help.salesforce.com/s/articleView?id=ind.comms_application_constraints.htm&type=5&language=en_US)