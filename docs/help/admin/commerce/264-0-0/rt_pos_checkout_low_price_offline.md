---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f29f9a0c552ec80a7e3859ea3ff9d727cd1937c73327ebf9d32b94ff2e2d118
title: Validate Lowest Price Offline in POS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_checkout_low_price_offline.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_low_price_offline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef93b03b1a9c47eeafa019b4b07e2b44fddcaf1a80aea62d65c6675024db0c28
description: Test and validate NRR's lowest price while in offline mode in the POS app.
products:
  - Commerce
release: "264"
---
# Validate Lowest Price Offline in POS

Test and validate NRR's lowest price while in offline mode in the POS app.

- Modern POS App Build: 9.0.1 or above
- Platform Support: iPhone & iPad
- Offline Support: Yes

1. In CMS, load a product file.
2. Load a Store Pricing file with different store-level prices for the product in different stores.
3. Load another Store Pricing file with different store-level prices for the product in the same stores as Step #2. You can make some of the prices higher and some lower. This step can be done three to four times with different values.
4. In the POS app, wait for the offline job to complete.
5. Download the offline files in the app after 10 minutes and check the price offline.
6. The NRR lowest price now displays if the product is scanned offline.