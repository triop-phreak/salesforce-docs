---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1781d403cb9acc313ae49f4205793f07b2d0197f826a5dd4af60a990ee265ec
title: Configure NRR Lowest Price Calculation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_checkout_low_price_calculation_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_low_price_calculation_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d7bc567bbcd33eaa9d58f9b78aa44782f49552e3081722d6674d2bd913481a5
description: To populate lowest prices, a Point of Sale account (Merchant, Region, Locale) must set value types for tender types for returns without receipts.
products:
  - Commerce
release: "264"
---
# Configure NRR Lowest Price Calculation

To populate lowest prices, a Point of Sale account (Merchant, Region, Locale) must set value types for tender types for returns without receipts.

- Modern POS App Build: 9.0.1 or above
- Platform Support: iPhone & iPad
- Offline Support: Yes

1. In CMS, go to **Store Management** | **Store Settings** | **Advanced**.
2. Under Tender types for returns without receipt, the value that is set must have at least one tender type to start collecting the historical prices (for example Cash). After this is set, for any subsequent feed runs, products collect the price history on a day-to-day basis. This also applies to file uploads via Manual Upload. It can take up to 90 minutes for the price history to reflect after a feed upload or direct change.
3. Under Lowest price period in days, set the number of history days to compare prices (for example 7). The default is five days.
    
    A price of zero isn't considered the lowest price. While looking for the lowest price, if the system doesn't find a price greater than 0, then no NRR price is returned.