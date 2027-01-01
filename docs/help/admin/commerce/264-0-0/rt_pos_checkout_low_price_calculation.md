---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff807e64e7c251d269b18969d220a2fbcce9d1c7d2e5132cea4e17832133b6cf
title: NRR Lowest Price Calculation in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_checkout_low_price_calculation.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_low_price_calculation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa74af007955d0f56ae03ca37fbca2d7a1e9a1c6e654148b5fa635c19d0ab6b4
description: "Point of Sale calculates the lowest price based on these criteria: Store Historical Prices, Product Multi-Region Historical Prices, and Product Historical Prices. When the lowest price is found for a given number of days, that price is returned as the NRR lowest price."
products:
  - Commerce
release: "264"
---
# NRR Lowest Price Calculation in Point of Sale

Point of Sale calculates the lowest price based on these criteria: Store Historical Prices, Product Multi-Region Historical Prices, and Product Historical Prices. When the lowest price is found for a given number of days, that price is returned as the NRR lowest price.

After an API call, Point of Sale calculates the lowest price in the this order: Store Historical Prices, Product Multi-Region Historical Prices, Product Historical Prices.

Step 1: The system looks at all the prices in the Store Inventory history for a product. It compares the list price, sales price, and price of the product for the last set number of days. The comparison searches for the lowest price. If the lowest price is found, then no further comparison is done. However, if it's not found, then the system proceeds to the next step.

Step 2: The system searches for the sales price in the Product Multi-Region history and provides the lowest price for the last set number of days. If the lowest price is found, then no further comparison is done. However, if it's not found, then the system proceeds to the next step.

Step 3: The system looks for the prices in the Product history. The system provides the lowest price for the last set number of days. However, if it's not found in this last step then no NRR price is returned.

## Known Issues & Restrictions

- In order to update the NRR price, the store price needs to be active for at least 90 minutes.

- **[Configure NRR Lowest Price Calculation](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_low_price_calculation_configure.htm&release=264.0.0&type=5)**  
    To populate lowest prices, a Point of Sale account (Merchant, Region, Locale) must set value types for tender types for returns without receipts.
- **[POS App Flow for NRR Lowest Pice](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_low_price_pos_flow.htm&release=264.0.0&type=5)**  
    Lookup a lowest price for a product in the POS app.
- **[Validate Lowest Price Offline in POS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_low_price_offline.htm&release=264.0.0&type=5)**  
    Test and validate NRR's lowest price while in offline mode in the POS app.