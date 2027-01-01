---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6967724e91367bba8cb3b45accf3c85787f613072c05a16e51d0b687fae481bc
title: Create Return and Cancel Fee Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_create_return_fee_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_create_return_fee_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b879ab02bde3daa92dda92a9115e824f11fddd2f58491ac09fcbce89c0da409
description: For each type of fee that you want to charge, create a product record and one price book entry for each supported currency. The actual price doesn’t matter, because you specify the fee amount when you create a return order or process a simple return or cancel.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Create Return and Cancel Fee Products

For each type of fee that you want to charge, create a product record and one price book entry for each supported currency. The actual price doesn’t matter, because you specify the fee amount when you create a return order or process a simple return or cancel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. From the App Launcher, find and select **Products**.
2. Click **New**.
3. Enter a Product Name, for example Restocking Fee.
4. Enter a Product Code, for example restocking\_fee.
5. Enter a Description, for example Charge a restocking fee when returning a product.
6. Select **Active**.
7. Click **Save**.
8. On the new product’s Details page, select the Related tab.
9. In the Price Books related list, click **Add Standard Price**.
10. If you use multiple currencies, select a currency from the dropdown list.
11. For List Price, enter a price. The value doesn’t matter. If the fee is a fixed amount, you can store the price here and retrieve it when adding a fee.
12. Select **Active**.
13. If you use multiple currencies, click **Save & New**, and add a price for each supported currency.
14. Click **Save**.

#### See Also

- [Products and Price Books](https://help.salesforce.com/s/articleView?id=sales.products_pricebooks.htm&type=5&language=en_US)
- [Charge Return and Cancel Fees](https://help.salesforce.com/s/articleView?id=commerce.om_charge_return_fees.htm&release=264.0.0&type=5 "You can charge fees for an order item being returned or canceled. Create one or more products to represent the fees, then implement a return or cancel process that handles them.")
- [Return and Cancel Fee Processes](https://help.salesforce.com/s/articleView?id=commerce.om_return_fee_process.htm&release=264.0.0&type=5 "To charge a fee on a return order line item during an RMA return, include the fee when creating the return order and process it when returning the return order line item. To charge a fee on a simple return or cancel, include it when submitting the return or cancel.")