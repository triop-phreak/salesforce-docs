---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 195007d9684a909f9eab057f36e7ddce0bbd8bb7c266eed6012c6b9438ab04ac
title: Add a Web Store Inventory Source for Order on Behalf Of
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_webstore_inventory_source_oobo.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_webstore_inventory_source_oobo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3418ff7205c5020356f976439ca494b9c353da501be86d3d007941263ba8c22
description: To use reservations when placing an order on behalf of a shopper, add a web store inventory source. Reservations help reduce out-of-stock errors by holding a product as soon as it’s placed in a cart.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Add a Web Store Inventory Source for Order on Behalf Of

To use reservations when placing an order on behalf of a shopper, add a web store inventory source. Reservations help reduce out-of-stock errors by holding a product as soon as it’s placed in a cart.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Previous step: [Connect B2C Commerce and Salesforce](https://help.salesforce.com/s/articleView?id=commerce.om_connect_b2c_and_salesforce_oobo.htm&release=264.0.0&type=5 "To get product and pricing data from B2C Commerce, set up a connection between B2C Commerce and your Salesforce org.")

See all steps in [Order on Behalf Of Setup](https://help.salesforce.com/s/articleView?id=commerce.om_order_on_behalf_of_setup_oobo.htm&release=264.0.0&type=5 "After you’ve installed and configured either an Order Management or B2B Commerce org or B2C Commerce instance, there are some Order on Behalf Of (OOBO) specific steps to take. Many of these tasks are the same whether you’re using Order Entry or OOBO. However, there are a few steps that are specific to the individual products. Complete the steps for your product and organization.").

The steps in this task are for B2C Commerce only.

If you set up a B2B or D2C Commerce using the Commerce Setup Assistant, your web store inventory source is already configured. To manually add an inventory source to your B2B or D2C Commerce org use the refreshed commerce app.

1. From the App Launcher, find and select **Web Store Inventory Sources**.
2. Click **New**.
3. Select a location or location group.
4. Select a web store.
5. Configure how long you want a reservation to last.
6. Enter an Inventory Cache TTL to set how long the cache lasts.
7. Select an inventory dimension.
8. Save your changes.

Next step: [Payments for Order on Behalf Of](https://help.salesforce.com/s/articleView?id=commerce.om_payments_oobo.htm&release=264.0.0&type=5 "Processing payments is an integral part of the Order on Behalf Of process. Whether you’re using Order Entry or OOBO with Order Management, you need a payment service. You can find payment activity in the order payment summary for each order.")

#### See Also

- [Order on Behalf Of Setup](https://help.salesforce.com/s/articleView?id=commerce.om_order_on_behalf_of_setup_oobo.htm&release=264.0.0&type=5 "After you’ve installed and configured either an Order Management or B2B Commerce org or B2C Commerce instance, there are some Order on Behalf Of (OOBO) specific steps to take. Many of these tasks are the same whether you’re using Order Entry or OOBO. However, there are a few steps that are specific to the individual products. Complete the steps for your product and organization.")
- [Video: Order on Behalf Of Setup](https://www.youtube.com/playlist?list=PLFNbZmUNjID6fmv7KZypuUcS32g2Tseu2)