---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5b0d3a4bf2c26711974a8d05f9ed5b7ae381ad4b6053b119b334381472bdc72
title: Create the Pricing Expression Set (Pricing Procedure)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_create_pricing_expression_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_pricing_expression_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0196f52ac0b8b347123b93841ea21ff8e7ccf30bd3430befd688fafd54441cc0
description: Create a pricing procedure that looks up list prices and calculates net unit prices for order line items.
release: "264"
---
# Create the Pricing Expression Set (Pricing Procedure)

Create a pricing procedure that looks up list prices and calculates net unit prices for order line items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_editions_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a></p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, open **Pricing Procedures**, and then click **New**.
2. Enter the pricing procedure details.
    
    - Name: Retail List Price Procedure
    - Usage Type: Pricing
    - Process Type: Default
    - Context Definition: AdvOrderSalesTxnContext\_\_stdctx
3. Add the PricingSetting node (Step 1).
    
    - Input Variables: LineItem maps to LineItem
    - Output Variables: Net Unit Price maps to NetUnitPrice, Subtotal maps to ItemNetTotalPrice
4. Add the ListPriceLookup node (Step 2 — Price Book Entries V2).
    
    - Input Rule Variables: Product maps to Product, Price Book maps to PriceBooks, Product Selling Model maps to ProductSellingModel
    - Input Variables: Quantity maps to LineItemQuantity, List Price Field maps to Constant\_UnitPrice\_Price\_Book\_Entry\_
    - Output Variables: List Price maps to NetUnitPrice, Subtotal maps to TotalLineAmount
5. Save, set the version rank, and then click **Activate**.