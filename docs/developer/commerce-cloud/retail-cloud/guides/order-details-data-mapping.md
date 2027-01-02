---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 502cfc8cc15cbb877fd62a978147e86d067e96b8ddcee06b7258837c7870dc90
title: Order Details Data Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/retail-cloud/guides/order-details-data-mapping.md
canonical_url: https://developer.salesforce.com/docs/commerce/retail-cloud/guide/order-details-data-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78e05da0b16c9a6c63def7a412450ed3c59f198ad0110c0e4295e3e1094b08c1
products:
  - Retail
---
# Order Details Data Mapping

The article below provides a data mapping table for the Order History and Order Refund pages in the POS app. It documents attributes displayed on both pages, listing the fields retrieved via the [GET Order SPI](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html) (ordersearchv2) for reference in the Return Workflow and Order History.

## Order History Data Mapping

| Subsection                | Label           | Data Mapping Key                                                                                                                    |
| ------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Order details cell        | Order Placed    | order.orderDate                                                                                                                     |
| Order details cell        | Order Status    | order.orderStatusText                                                                                                               |
| Order details cell        | Order Number    | order.displayOrderId                                                                                                                |
| Customer information cell | Store Associate | order.productList.salesAssociateAttribution.storeAssociateId <br>**Note:** Multiple store associate attributions are joined by ", " |
| Customer information cell | Phone           | order.customerProfile.phoneMobile <br>**Note:** Formatted to phone number format                                                    |
| Customer information cell | Address         | order.customerProfile.address.addressLine1                                                                                          |
| Customer information cell | Customer        | order.customerProfile.firstName order.customerProfile.lastName <br>**Note:** First name and last name joined by " "                 |
| Customer information cell | Email           | order.customerProfile.email                                                                                                         |
| Product cell              | Product Name    | order.productList[n].name                                                                                                           |
| Product cell              | Product ID      | order.productList[n].productId                                                                                                      |
| Product cell              | Product Image   | order.productList[n].imageURL                                                                                                       |
| Product cell              | Color           | order.productList[n].color                                                                                                          |
| Product cell              | Size            | order.productList[n].size                                                                                                           |
| Product cell              | Unit Price      | order.productList[n].price <br>**Note:** Key may change depending if store price and/or sale price is present                       |
| Product cell              | Quantity        | order.productList[n].quantity                                                                                                       |
| Product cell              | Subtotal        | order.productList[n].subtotal                                                                                                       |
| Product cell              | Status          | order.productList[n].orderStatusText                                                                                                |
| Order summary cell        | Subtotal        | order.orderSubTotal                                                                                                                 |
| Order summary cell        | Discount        | order.transactionDiscountAmount                                                                                                     |
| Order summary cell        | Net Subtotal    | order.taxableAmount                                                                                                                 |
| Order summary cell        | Shipping Costs  | order.shippingSubTotal                                                                                                              |
| Order summary cell        | Tax             | order.taxSubTotal <br>**Note:** If multiple taxes are applied, order.taxRates is used to list taxes                                 |
| Order summary cell        | Tax Exemption   | order.taxExemption                                                                                                                  |
| Order summary cell        | Rounding        | order.tenders[n].roundingAmount                                                                                                     |
| Order summary cell        | Tip             | order.tipTotal                                                                                                                      |
| Order summary cell        | Order Total     | order.totalAmount                                                                                                                   |
| Order status cell         | Order Status    | order.orderStatusText                                                                                                               |
| Payment method cell       | Tender Type     | order.tenders[n].paymentMethod                                                                                                      |
| Payment method cell       | Tender Amount   | order.tenders[n].amountAuthorized                                                                                                   |
| Notes                     | Notes           | order.notesList                                                                                                                     |

![Order History](https://developer.salesforce.com/docs/media/retail-cloud/screenshot-2024-01-25-at-4-20-51-pm.png)

## Order Refund Data Mapping

|                     |                |                                                                    |
| ------------------- | -------------- | ------------------------------------------------------------------ |
| Subsection          | Label          | Data Mapping Key                                                   |
| Order details cell  | Order Number   | order.orderID                                                      |
| Order details cell  | Shipped To     | order.billingName                                                  |
| Order details cell  | Payment method | order.tenders[n].paymentMethod                                     |
| Order details cell  | Address        | order.shippingAddress                                              |
| Order details cell  | Order Date     | order.orderDate                                                    |
| Return product cell | Product Name   | order.productList[n].name                                          |
| Return product cell | Product ID     | order.productList[n].productId                                     |
| Return product cell | Product Image  | order.productList[n].imageURL                                      |
| Return product cell | Color          | order.productList[n].color                                         |
| Return product cell | Size           | order.productList[n].size                                          |
| Return product cell | Unit price     | order.productList[n].price                                         |
| Return product cell | Quantity       | order.productList[n].quantity                                      |
| Return product cell | Subtotal       | order.productList[n].subtotal                                      |
| Refund summary cell | Subtotal       | subTotal **Note:** Sum of each selected refund products            |
| Refund summary cell | Discount       | discount **Note:** Sum of each selected refund products            |
| Refund summary cell | Net Subtotal   | subTotal - discount **Note:** Sum of each selected refund products |
| Refund summary cell | Tax            | tax **Note:** Sum of each selected refund products                 |
| Refund summary cell | Tax Exemption  | taxExemption **Note:** Sum of each selected refund products        |
| Refund summary cell | Refund Total   | total **Note:** Sum of each selected refund products               |

![Order Refund](https://developer.salesforce.com/docs/media/retail-cloud/screenshot-2024-01-25-at-4-22-12-pm.png)
