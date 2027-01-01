---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74abd412d34cebbce59eeeb8bb1fedc831f10fc3f5fde892692eb1e1a65cff15
title: Product Visibility and Recommendations in Real Time
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_view_visibility_rule_outcomes_during_product_discovery.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_view_visibility_rule_outcomes_during_product_discovery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5efd6ce5f12cbaab5dab2e24e549821ccb10ead8660846d07fed917d36ca152a
description: As you browse the catalog, Product Discovery evaluates the current transaction against configuration rules. Based on the rules you configure, Product Discovery shows messages, disables products, and recommended products directly in the browsing experience.
products:
  - Revenue Cloud
release: "264"
---
# Product Visibility and Recommendations in Real Time

As you browse the catalog, Product Discovery evaluates the current transaction against configuration rules. Based on the rules you configure, Product Discovery shows messages, disables products, and recommended products directly in the browsing experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d29329e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29329e64 ">To view visibility rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29329e64 ">Product Catalog Management Designer</td>

          </tr>
        </tbody>
      </table>

## Visibility Rules

Visibility rules control how products appear in the catalog based on your current transaction. When configured rules evaluate the transaction, products that don't meet the conditions are restricted or hidden from selection. This makes sure that sales reps see only the products that are valid for the current context, reducing errors and improving accuracy during the quoting process.

![Disabled products shown in the product list when the Disqualified filter is applied](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_disabled_message.png)

1. On the **Browse Products** page, browse or search for products.
2. To find products disabled by rules, apply the **Disqualified** filter.
3. Review the message to understand why a product is disabled.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Example: Disable products based on the transaction.

Use a disable rule to make certain products disabled in Product Discovery when the transaction meets specific conditions. In this example, when the transaction includes a Desktop Computer, Product Discovery disables a set of related products while users browse the catalog.

```
@(virtual = "true")
type Transaction {
  @(sourceContextNode = "SalesTransaction.SalesTransactionItem")
  relation lineitems : LineItem;
  rule(
    lineitems[DesktopComputer],
    "disable",
    "relation", "LineItem",
    "type", "DisabledProducts",
    "message", "These products are unavailable based on the current transaction."
  );
}
type LineItem;
type DesktopComputer : LineItem;
type DisabledProducts;
type Monitor  : DisabledProducts;
type Keyboard : DisabledProducts;
type Mouse    : DisabledProducts;
```

## Product Recommendations

Recommendation rules show suggested products based on your current transaction. You can review these suggestions, understand why they’re recommended, and easily add them to your quote.

![Recommendations panel with recommended products](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_prod_recommend.png)

1. On the **Browse Products** page, click **Recommendations** in the left panel.
2. Review the suggested products and the messages explaining why they’re recommended.
3. Add recommended products directly from the list to the transaction, or continue browsing.
    
    To view products that are disabled but also recommended, use the **Disqualified** filter.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Example: Recommend products based on the transaction.

Recommendation rules show relevant products based on the current transaction. Recommended products appear in the Recommendations panel and can be added to the transaction, but the rules don't restrict or prevent product selection.

In this example, when the transaction includes a Primary Product, Product Discovery recommends a group of products while users browse the catalog.

```
@(virtual = "true")
type Transaction {
  @(sourceContextNode = "SalesTransaction.SalesTransactionItem")
  relation lineitems : LineItem;
  rule(
    lineitems[Laptop],
    "recommend",
    "type", "RecommendedProducts",
    "message", "Consider these add-ons for the selected laptop."
  );
}
type LineItem;
type Laptop : LineItem;

type RecommendedProducts;
type Headset      : RecommendedProducts;
type Mouse     : RecommendedProducts;
type ExtendedWarranty : RecommendedProducts;
```

## Auto-Add and Auto-Delete

Product Discovery evaluates configured rules and automatically adds or removes products from a transaction when the specified conditions are met.

1. On the **Browse Products** page, add a product that triggers a rule to add products.
2. Click **Preview** to view the transaction.
3. Review the products that were automatically added to the transaction.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Example: Automatically add products based on the transaction.

```
@(virtual = "true")
type Transaction {
  @(sourceContextNode = "SalesTransaction.SalesTransactionItem")
  relation lineitems : LineItem;
  rule(
  require(lineitems[APIAccessRequests], lineitems[QuantumBitDatabase], "Unable to add Quantum Bit Database");
}

type LineItem;
type APIAccessRequests : LineItem;

type QuantumBitDatabase : RequiredProducts;
```

## Messages

Messages display error, warning, or informational alerts based on the current transaction. They appear at the top of the Browse Products page when a message rule applies, providing guidance without interrupting browsing.

![Message bar showing error, warning, and info messages triggered by configuration rules](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_visibility_rule_message.png)

1. On the **Browse Products** page, select or add a product.
2. If an alert appears at the top of the page, click **Errors**, **Warnings**, or **Info** to view the messages.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Example: Display messages based on the current transaction

Use a message rule to show info, warning, or error messages in Product Discovery when the transaction meets specific conditions. Message rules guide users by explaining important conditions or considerations as they browse the catalog.

In this example, when the transaction includes a Primary Product, Product Discovery shows a message to inform the user.

```
@(virtual = "true")
type Transaction {
  @(sourceContextNode = "SalesTransaction.SalesTransactionItem")
  relation lineitems : LineItem;

  rule(
    lineitems[PrimaryProduct],
    "message",
    "info",
    "message", "Info: Review available options before continuing."
  );

  rule(
    lineitems[PrimaryProduct],
    "message",
    "warning",
    "message", "Warning: This selection may require additional review."
  );

  rule(
    lineitems[PrimaryProduct],
    "message",
    "error",
    "message", "Error: This selection requires a correction before you proceed."
  );
}
```