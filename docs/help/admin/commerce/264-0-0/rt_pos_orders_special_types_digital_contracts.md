---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f89a7b07082dce0baa46d7e8ef6b807c1dfb0823b86e0188fff1417306a4329
title: Point of Sale Digital Contracts for Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_special_types_digital_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_digital_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c294272212da222c2fc19203a13e167585876d7e0e5b5eadb974343d517a0c56
description: Digital Contracts let a customer review and sign a contract on the POS device during a sale. When a product in the cart requires a contract, the customer signs before checkout, and the app saves and delivers a signed PDF for the order.
products:
  - Commerce
release: "264"
---
# Point of Sale Digital Contracts for Products

Digital Contracts let a customer review and sign a contract on the POS device during a sale. When a product in the cart requires a contract, the customer signs before checkout, and the app saves and delivers a signed PDF for the order.

Use Digital Contracts to require contract signatures for specific products. Map contracts to individual products, such as high-value items or products that require purchase agreements. When a customer adds a mapped product to the cart, the app automatically presents the required contract for signing during checkout.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip Digital Contracts are product-based. For contract signatures based on order type (layaway or finance tenders), see [Electronic Contracts](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_electronic_contracts.htm&release=264.0.0&type=5 "The POS app provides an option to ask customers to sign an electronic contract within the app when they place a layaway order or add finance as a tender. Once the contract is signed, the app generates the PDF of those documents which can be printed from the app.").

## How Digital Contracts Work

1. When a customer adds a product that requires a contract to the cart, the app automatically lists the required contracts.
2. The customer reviews and signs each contract on the device.
3. The app generates a signed PDF and saves it to the order.
4. The app delivers the signed PDF to your configured FTP or SFTP server.
5. Associates can reprint the contract from the device.

## Requirements

- Shoppers log in to complete orders with Digital Contracts. Digital contracts don't support guest checkout for orders that require a contract.
- Configure an FTP or SFTP server to receive signed contract PDFs.

- **[Configure Point of Sale Digital Contracts for Products](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_digital_contracts_configure.htm&release=264.0.0&type=5)**  
    Map digital contracts to product attributes. When a cart item's attribute matches a configured value, the app requires contract signing at checkout.
- **[Point of Sale Digital Contracts for Products Behavior](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_digital_contracts_pos_behavior.htm&release=264.0.0&type=5)**  
    When a cart contains a product that requires a contract, the POS app lists the required contracts, the customer signs each one on the device, and the app saves and delivers a signed PDF before checkout. Sign all required contracts before payment.