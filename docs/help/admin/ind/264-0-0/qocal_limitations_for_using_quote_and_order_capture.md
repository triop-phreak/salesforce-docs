---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 296306c4e11a93f834f2be1ebc745da19710645f460564009dbc7d8ad21f8bda
title: Transaction Management Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_limitations_for_using_quote_and_order_capture.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_limitations_for_using_quote_and_order_capture.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c61eed5ca6bc43815102fa402a4327d85a2bb0599a863026f1673e66f023c49
description: Review essential requirements and behaviors before using Transaction Management to manage your quotes and orders. Understanding these configurations, including page layout updates, Lightning record page components, pricing synchronization, custom automation boundaries, and field permissions (including Context Definition mappings), ensures accurate transaction processing and data integrity.
products:
  - Revenue Cloud
release: "264"
---
# Transaction Management Considerations

Review essential requirements and behaviors before using Transaction Management to manage your quotes and orders. Understanding these configurations, including page layout updates, Lightning record page components, pricing synchronization, custom automation boundaries, and field permissions (including Context Definition mappings), ensures accurate transaction processing and data integrity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Required Lightning Page Components for Transaction Line Editors

Check that your Quote and Order Lightning record pages include the required components in Lightning App Builder so that auto-refreshing, group renaming, and Instant Pricing work in the Transaction Line Editor (TLE) and Sales Transaction Line Editor (STLE).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important We strongly recommend using the Sales Transaction Line Editor (STLE) because its streamlined, single-grid layout improves performance at scale and provides access to the latest capabilities in Transaction Management. The Transaction Line Editor remains available, but it’s no longer being enhanced.

  
| Component or Setting | Where to Configure | Purpose and Requirements |
| --- | --- | --- |
| Sales Transaction Line Editor (STLE) or Transaction Line Editor (TLE) | Quote and Order Record Pages | Add one of these editors so users can view and edit transaction lines. Use the Sales Transaction Line Editor if Instant Pricing is turned on in Revenue Settings. |
| Transaction Line Progress Indicator and Transaction Summary Component | Quote and Order Record Pages | Add this indicator to both pages so the line editor automatically refreshes after line updates and displays the Refreshing Prices status. |
| Quote Line Group Name display column | Quote and Order Record pages, in the editor's component properties | Add the Quote Line Group Name column to the editor's Display Columns and verify the context definition mapping so users can view, group by, and rename product or ramp deal groups. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Instant Pricing isn't supported on the legacy Transaction Line Editor.

## UI and Button Configurations

- Revenue Management excludes support for Add Products and Edit Products buttons on quote and order related lists.
- Turn off these buttons on quote and order page layouts.
- Sales reps use the Add Product search field or the Browse Catalog button to find and add products.
- To use the Browse Catalogs quick action on quote and account record pages, set up Product Discovery.

## Pricing and Data Synchronization

- Product updates and price changes require decision table refreshes, price syncing, and updates to context definitions.
- If you add a new product, update product pricing, or create contract pricing, refresh all decision tables in your org.
- If you define a qualification rule for a new product in Product Catalog Management, update the decision table for that specific rule.
- Sync pricing data after changing information in Salesforce Pricing to make sure that reps see accurate prices.
- Salesforce Pricing automatically populates Net Unit Price, Net Total Price, Total Adjustment Amount, Pricing Term Count, and Total Line Amount for order products.
- Make these fields "read only" on the order product page layout and verify their Context Definition mapping direction to prevent manual edits when a pricing engine is active.
- Building custom flows or triggers to copy Quote Line Item pricing or schedule fields like StartDate, NetUnitPrice, NetTotalPrice, or ParentQuoteLineItemId during Opportunity-to-Quote sync can cause duplicate Quote Line Details, duplicate Invoice Lines, and field integrity errors. Standard Opportunity-to-Quote sync already runs multi-pass internal saves and discount routines that conflict with concurrent custom automations.

## Considerations and Limitations for Line Editor and UI Behavior

Review these platform behaviors, limitations, and workarounds before configuring the Transaction Line Editor and Sales Transaction Line Editor.

- Fields marked as read-only through field-level security or permission sets can remain editable inside the line editor because field editability is governed by the context definition mapping direction. To prevent users from editing specific fields in the grid, open your custom context definition and change the attribute mapping direction from Input and Output to Input only.
- Lookup filters on Quote Line Item and Order Product fields are enforced on standard record detail pages, but they aren't enforced inside the line editor grid. To enforce lookup constraints in the grid, use custom validation rules or before-save record-triggered flows that align with your transaction processing rules. Scope your validation rules carefully so they don't block catalog inserts, automated pricing passes, or synced Opportunity Product updates.
- Instant Pricing works in both the Sales Transaction Line Editor and the Transaction Line Editor. However, the Instant Pricing Active by Default setting in Revenue Settings applies only to the Sales Transaction Line Editor. If you use the Transaction Line Editor, turn on Instant Pricing on your Quote Lightning record page.
- Users can't view, group by, or rename newly created lines or ramp groups unless you explicitly add the Quote Line Group Name field to the editor's Display Columns and map it in the context definition.
- Custom column header labels configured in Display Columns can't be translated through Translation Workbench, and the Sequence field on a Product Bundle Definition doesn't automatically populate the Sort Order on Quote Line Items when a bundle is added.
- Display Columns configured on the Sales Transaction Line Editor component can be dropped during FlexiPage deployments. Before deploying, check that your FlexiPage XML metadata includes componentInstanceProperties for display fields, or deploy the FlexiPage directly.
- When a sales rep adds a product from the **Add Product** search field, the line is created with a quantity of 1 and the quantity stays locked until the quote is saved. The quote total, quote summary, and line item count don't include the line until the save finishes. To set a quantity before the line is added, use **Browse Catalogs**. To change the quantity after a Quick Search add, save the line, edit the quantity, and save again.

## API and Integration Rules

- Use the Place Order API to create, edit, and price orders for custom user interfaces.
- Salesforce Pricing doesn’t trigger when you use other mechanisms, such as sObject APIs.
- Any update to Order or Order Product records outside the Transaction Line Editor or Sales Transaction Line Editor (including updates through the API, Process Builder, or manual field edits) sets the validation result to Transaction Incomplete. This requires repricing before the order can be activated. This behavior applies to all fields, including non-pricing fields such as Description.
- Similarly, any update to Quote Line Items outside the line editors invalidates the pricing status and triggers a Reprice All requirement. If your org has automations or triggers that modify Quote Line Item or Order Product fields, ensure they run within the supported transaction flow to avoid pricing validation errors.
- Updating Quote Line Items outside the line editors invalidates the pricing status and requires a Reprice All action. Avoid invoking repricing APIs, invocable pricing actions, or custom pricing hooks synchronously inside record-triggered flows or triggers on Quote or QuoteLineItem, because multi-pass saves cause recursive loops, record-locking errors such as UNABLE\_TO\_LOCK\_ROW or SELF\_REFERENCE\_FROM\_TRIGGER, and Apex CPU time limit exceptions.
- The Asset object doesn’t support the Quote Action related list because Revenue Management creates assets from finalized orders rather than quotes.
- To view amendments, renewals, or cancellations, use the associated order records.

## Attribute Query Limit for Virtual Objects

- Quote Line Item Attribute (`QuoteLineItemAttribute`), Order Product Attribute (`OrderItemAttributes`), and Asset State Period Attribute are virtual objects that read attribute data stored in the standard `AttributeValueStore` object.
- When filtered by a parent relationship, queries in Workbench, Salesforce Object Query Language (SOQL), and Apex return attributes for only the first 2,000 records.
- The same limit applies to `SELECT COUNT()`, so the returned count can be lower than the actual total. For example, if a quote has 2,500 line items with attributes, this query returns a count of only 2,000: `SELECT COUNT() FROM QuoteLineItemAttribute WHERE QuoteLineItem.QuoteId = 'quoteId'`.
- To get the full attribute count, use the Revenue Lifecycle Management Context APIs. Call Context Init to get a `contextId`, and then call `queryTags` with the `SalesTransactionItemAttribute` and `SalesTransactionItem` tags.

## Feature Compatibility and Permissions

- Users with Subscription Management permissions use existing standalone products, bundles, and generate assets in both Subscription Management and Revenue Cloud.
- Revenue Cloud shows these fields after enablement: Include component by default (set to true for static bundles), Allow qty changes, Min qty, Max qty, and Group.
- Contact Salesforce Customer Support to resolve validation errors resulting from modifications to an existing bundle.
- Subscription Management users manage standalone products, bundles, and assets in both Subscription Management and Revenue Cloud.

## More Resources

- [Customize Related Lists](https://help.salesforce.com/s/articleView?id=platform.customizing_related_lists.htm&type=5&language=en_US)
- [Refresh a Decision Table](https://help.salesforce.com/s/articleView?id=ind.bre_refresh_decision_table.htm&type=5&language=en_US)
- [Product Discovery Setup](https://help.salesforce.com/s/articleView?id=ind.qocal_product_discovery_setup.htm&type=5&language=en_US)
- [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US)
- [Field Permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US)
- [Sync Pricing Data](https://help.salesforce.com/s/articleView?id=ind.pricing_sync_pricing_data.htm&type=5&language=en_US)