---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0250a37956f04e2dce8361275d0dee8914ee895a4262f6ff1b9c72e44af248c
title: Support Specialized Order Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_special_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94597584cb6c9772e519533de488b715e057fcffa5b72f52cb178fa51e86cedc
description: Point of Sale supports specialized order types, including digital contracts, electronic contracts, gift registries, serialized products, and tariff surcharges. Retailers can manage gift registries directly on the POS app. They can also manage tariff surcharges in Point of Sale and configure tariff rates in the CMS. Activation codes are also supported via SPI.
products:
  - Commerce
release: "264"
---
# Support Specialized Order Types

Point of Sale supports specialized order types, including digital contracts, electronic contracts, gift registries, serialized products, and tariff surcharges. Retailers can manage gift registries directly on the POS app. They can also manage tariff surcharges in Point of Sale and configure tariff rates in the CMS. Activation codes are also supported via SPI.

- **[Point of Sale Digital Contracts for Products](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_digital_contracts.htm&release=264.0.0&type=5)**  
    Digital Contracts let a customer review and sign a contract on the POS device during a sale. When a product in the cart requires a contract, the customer signs before checkout, and the app saves and delivers a signed PDF for the order.
- **[Enable Electronic Contracts](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_electronic_contracts.htm&release=264.0.0&type=5)**  
    The POS app provides an option to ask customers to sign an electronic contract within the app when they place a layaway order or add finance as a tender. Once the contract is signed, the app generates the PDF of those documents which can be printed from the app.
- **[Manage Gift Registries on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_gift_registries.htm&release=264.0.0&type=5)**  
    Gift registries are supported in the POS app through an SPI. Using the SPI, businesses can access gift registries. Shoppers can make purchases off the registrant's list that can be noted back for the correct amount updates. Registrants can also use the store POS to return registry items in one transaction, irrespective of how many orders those items originated from
- **[Support Serialized Products for Sales & Returns](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_serialized_sales_returns.htm&release=264.0.0&type=5)**  
    Point of Sale provide features to support the sale and return of serialized products. When a serialized product has been added to a cart or returned, users is prompted to scan or manually enter the product's serial number.
- **[Managing Tariff Surcharges in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_tariff_surcharges.htm&release=264.0.0&type=5)**  
    Manage tariff surcharges in the POS app so merchants can consistently apply them and shoppers have a clear understanding of the impact on their purchases. The POS dynamically calculates the tariff based on the order subtotal and updates the amount as items are added or removed. The tariff appears as a separate charge, distinct from the subtotal and tax.