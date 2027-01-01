---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80b38afa6ef4296b26ce9dea20741c6495c40e6c81091bcc951e7cc62158141e
title: NRR POS App Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_nrr_pos_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_nrr_pos_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f5f8ddfb9d62190636d239771a20ac7cefafb079f570a79ec48e2b231175a82
description: Conduct returns for customers with no profile or no receipts in the POS app app.
products:
  - Commerce
release: "264"
---
# NRR POS App Flow

Conduct returns for customers with no profile or no receipts in the POS app app.

## Initiating NRR

Tap the **Returns and Exchanges** deeplink in the POS app. Then select **No Receipt** and perform a return by searching by customer, order, credit card, or product.

If searching by product, there are options to manually enter or scan the barcode. Optionally, you can look up the product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note If No Receipt Returns - Search by Product is turned off, users see the error message, "_Returns without receipt records are not allowed_," which prevents them from processing an NRR via product search.

## Product Price Correction

Once the product has been found, the app prompts the store associate to correct the price.

If no price correction is needed, the app performs the lowest price of the returning item (depending on the time frame preset in CMS). If a price correction is needed, the store associate can enter the price and select a reason code.

Tap **Return Selected Product** to the product to the cart to initiate the refund process. Tap **Return** to select the type of refund tender.

If the manager approval required setting is turned on and the logged-in associate's role isn't a manager, then the POS app prompts for a manager login.

Once the associate enters the manager's credentials, the return is completed.

## Completing Returns

Tap **Return Selected Product** to the cart to initiate the refund process. Tap **Return** to select the type of refund tender.

If the manager approval required setting is turned on and the logged-in associate's role isn't a manager, then the POS app prompts for a manager login.

Once the associate enters the manager's credentials, the return is completed.