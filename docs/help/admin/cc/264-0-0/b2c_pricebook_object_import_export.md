---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b632c26a05414a6ac7109b741c637b3d292e71c2ef0df106cab80ef25a0233c
title: Price Book Object Import/Export in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_pricebook_object_import_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_pricebook_object_import_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd6bf8716b1423c42bc9600c13218bd23e2c4736c15d75526c00b5ddb038d70b
description: Use the pricebook.xsd schema file to import and export price books, including the delete, delete-all, UPDATE, REPLACE, and MERGE modes that control how price entries are added or removed.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Price Book Object Import/Export in B2C Commerce

Use the pricebook.xsd schema file to import and export price books, including the delete, delete-all, UPDATE, REPLACE, and MERGE modes that control how price entries are added or removed.

Import and export operate on a selected price book.

## Deleting Price Tables

The price book import supports two deletion modes with different behaviors:

- **delete mode**: Removes only continuous price entries (price entries without an "online from" or "online to" date range). To delete scheduled price entries using this mode, explicitly pass the `online-from` and `online-to` date values in the XML.
- **delete-all mode**: Removes all price entries for a SKU, regardless of whether they are continuous or scheduled. This mode doesn’t require date parameters.

To delete all price tables associated with a specific SKU with a single line, use the `delete-all` attribute, as follows:

```markup
<price-table product-id="xyz" mode="delete-all" /> 
```

To delete a continuous price entry using `delete` mode:

```markup
<price-table product-id="xyz" mode="delete" /> 
```

To delete a scheduled price entry using `delete` mode, include the date range:

```markup
<price-table product-id="xyz" mode="delete" online-from="2026-01-01T00:00:00.000Z" online-to="2026-12-31T23:59:59.999Z" /> 
```

## Import Mode and Storefront Visibility

If you import your price book in UPDATE mode, you update each row in the price book table in one transaction and the new price is visible in the storefront after the transaction commits.

When updating price tables, remember that a product can have only one active price table at a time. Don’t update a price table’s online dates to overlap the online dates of another price table for the same product.

If you import in REPLACE mode, you load the whole price book in one transaction and the new prices shown after transaction commit. The prices for the cart aren’t cached but the script calculateCart.ds loads the price for a line item. Price book changes made in this mode are visible in the storefront after the transaction has been committed. If a line item price changes after the price book load, the new price is visible in the cart as well.

If you import a [read-only price book](https://help.salesforce.com/s/articleView?id=cc.b2c_optimized_price_books.htm&release=264.0.0&type=5 "Read-only price books are XML-based price books that import at least 60% faster than standard editable price books and can hold up to 300 million prices. Read-only price books are helpful for merchants who manage prices in a third-party PIM and import frequently. The tradeoff for increased import speed is that you can't edit individual prices through the standard Business Manager process."), the time it takes to complete the import decreases by 60%. However, the prices can't be manually edited in Business Manager. Read-only price books can be imported in REPLACE mode for the fastest import times and fewest import failures. To use read-only price books, contact Salesforce Customer Support to have the High Scale Price Books feature enabled.

You can't change the currency of a price book using import in MERGE or UPDATE mode. However, you can change the currency of a price book in REPLACE mode.

If you import your price book in DELETE mode, you delete the complete price book, instead of just the price assignments of SKUs listed in the XML.

If you don't plan to reuse the price book, we recommend creating a custom job calling script API PriceBookMgr.unassignPriceBookFromAllSites(PriceBook). This API removes all price book site assignments for that price book after you delete the price book.

Price book import ignores price books containing a negative amount or quantity value. The import log reports the problem.

Price book import rejects price books with unknown currencies. The system reports a data warning.

## Read-Only Price Books

`Delete` and `Delete-all` are the only mode attributes supported for read-only price books. If you import a read-only price book in REPLACE mode with any mode attribute, the import succeeds but ignores the mode attribute. If you import a read-only price book in MERGE or UPDATE mode with the `delete` attribute, it behaves the same as an editable price book.

Read-only price books process Delete-all imports first. For example, you’re selling scarves with a tiered pricing structure. If a shopper buys one, they cost three dollars each. If the shopper buys five scarves, they cost two dollars each. You want to update your pricing for the scarves so that they cost two dollars and fifty cents regardless of how many a shopper purchases. You can update the price table using the Delete-all import mode.

When importing a read-only price book, you can’t specify a `<targetNamespace>` value.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Example">
        <caption>Example</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143623e158">Price Table Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143623e161">Price Table Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Price Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d143623e158 ">Original Price Table</td>

            <td data-label="Price Table Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d143623e161 ">
              <p dir="ltr"><code>&lt;price-table product-id="scarf"&gt;</code></p>
              <p dir="ltr"> <code>&lt;amount quantity="1"&gt;3.00&lt;/amount&gt;</code></p>
              <p dir="ltr"> <code>&lt;amount quantity="5"&gt;2.00&lt;/amount&gt;</code></p>
              <p style="margin-bottom:0;" dir="ltr"><code>&lt;/price-table&gt;</code></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Price Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d143623e158 ">Imported Price Table</td>

            <td data-label="Price Table Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d143623e161 ">
              <p dir="ltr"><code>&lt;price-table product-id="scarf"&gt;</code></p>
              <p dir="ltr"> <code>&lt;amount quantity="1"&gt;2.50&lt;/amount&gt;</code></p>
              <p dir="ltr"><code>&lt;/price-table&gt;</code></p>
              <p dir="ltr"><code>&lt;price-table product-id="scarf"
                                             mode="delete-all"&gt;</code></p>
              <p style="margin-bottom:0;" dir="ltr"><code>&lt;/price-table&gt;</code></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Price Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d143623e158 ">New Price Table</td>

            <td data-label="Price Table Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d143623e161 ">
              <p dir="ltr"><code>&lt;price-table product-id="scarf"&gt;</code></p>
              <p dir="ltr"> <code>&lt;amount quantity="1"&gt;2.50&lt;/amount&gt;</code></p>
              <p style="margin-bottom:0;" dir="ltr"><code>&lt;/price-table&gt;</code></p>
            </td>

          </tr>
        </tbody>
      </table>

After the import, only the price in the new price table takes effect. All scarves cost two dollars and fifty cents, regardless of quantity purchased.

## Pipelets

ImportPriceBooks

ExportPriceBooks

These pipelets operate on the price books passed to them.