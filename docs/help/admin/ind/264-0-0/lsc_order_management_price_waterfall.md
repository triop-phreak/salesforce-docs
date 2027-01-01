---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79c04a843e15941cf35700288208e491042bd5c51d6a09bb9c53edd95445de93
title: Price Waterfall
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_price_waterfall.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_price_waterfall.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4a5676c790231fcf14723437ac5cc0a2a38f60e460e5e3ce1f00c5b1e8fcbd7
description: Price Waterfall shows a step-by-step breakdown of every pricing operation applied to a quote line item—list price, discretionary discounts, automated discounts, and net price.
products:
  - Life Sciences
release: "264"
---
# Price Waterfall

Price Waterfall shows a step-by-step breakdown of every pricing operation applied to a quote line item—list price, discretionary discounts, automated discounts, and net price.

Field reps can view this breakdown for previously submitted or web-created quotes by downloading the waterfall data, or for offline quotes, automatically. The Offline Pricing SDK calculates the waterfall locally on the device and uploads it to the org the next time the rep syncs. No manual download is required for offline quotes.

After setup, field reps tap the Net Unit Price on a line item to see the waterfall. A quote must have line items priced through a discount flow for the waterfall to be available.

Price Waterfall turns on automatically when you set up your org using Salesforce Go.

## What Happens When You Turn Off Each Scope

 
| Scope | What happens |
| --- | --- |
| Price Waterfall (entire org) | The next time a field rep syncs their iPad, locally cached waterfall data gets removed, and the waterfall popover no longer appears for anyone. |
| Price Waterfall Persistence only (Price Waterfall stays on) | Field reps can still see the popover while online. Cached data gets cleared, and offline viewing stops working. |
| Price Waterfall for one user | The next time the relevant field rep syncs their iPad, the popover disappears for them only. Other field reps remain unaffected. |

- **[Price Waterfall Considerations](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_price_waterfall_considerations.htm&release=264.0.0&type=5)**  
    Review these considerations before you configure Price Waterfall and Price Waterfall Persistence.
- **[Turn on Price Waterfall Persistence](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_turn_on_price_waterfall_persistence.htm&release=264.0.0&type=5)**  
    Turn on Price Waterfall Persistence so iPads cache waterfall data locally, letting field reps view pricing calculations offline, after closing the popover, and whenever the app relaunches. Price Waterfall Persistence works only if you've turned on Price Waterfall.