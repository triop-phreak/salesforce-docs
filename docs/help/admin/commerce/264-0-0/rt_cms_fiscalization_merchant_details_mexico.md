---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6df3bc434adcadd232c0844e50cc6aa805c4dd09a417227e99ede992dbbd2f5
title: FiscalPop Merchant Details for Mexico
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_fiscalization_merchant_details_mexico.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_merchant_details_mexico.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba9a1d1598686a324f3144ef41a417829e9eda2232968d6352727056ecb5447f
description: To use Point of Sale in Mexico, merchants set up an account with FiscalPop. During setup, Point of Sale requires the Stamping URL, Auth Token, and Invoice URL from the merchant or from FiscalPop.
products:
  - Commerce
release: "264"
---
# FiscalPop Merchant Details for Mexico

To use Point of Sale in Mexico, merchants set up an account with FiscalPop. During setup, Point of Sale requires the Stamping URL, Auth Token, and Invoice URL from the merchant or from FiscalPop.

- **Stamping URL:** The base URL that Point of Sale uses to submit the merchant’s transactions to FiscalPop. Point of Sale reports transactions with these FiscalPop APIs.
    
    - `/order/stamp`: Reports a sale when all required customer information is provided during the sale.
    - `/order/pending`: Reports a sale when the required customer information isn’t provided during the sale. Customers can go to a FiscalPop-hosted page, enter the required information, and get electronic proof of payment.
    - `/order/refund`: Reports returns to FiscalPop.
- **Auth Token:** The authorization token that gives Point of Sale access to FiscalPop APIs for the merchant.
- **Invoice URL:** A merchant-specific URL that FiscalPop provides. Receipts show the URL as plain text and as a QR code. Customers use the URL or QR code to go to the FiscalPop page and generate and print their electronic proof of payment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The POS app doesn’t print electronic proof of payment. Customers print it themselves, so the store needs an internet browser and a standard printer.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note For details about FiscalPop integrations, including data schemas, configuration steps, and platform-specific integration guides for Shopify, Amazon, and MercadoLibre, see the [FiscalPop documentation](https://docs.fiscalpop.com/).