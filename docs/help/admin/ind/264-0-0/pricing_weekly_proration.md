---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5308b734759864f0a00ec7fef781f758bee14e9fdac2ae6346b12c15059e71ee
title: Weekly Proration Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_weekly_proration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_weekly_proration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 091724b314624e446780123b6e84358d179ffe1a4478ee31d9ebed0f7d5c4cb0
description: Demonstrates how the system calculates pricing based on a 7-day billing cycle, for subscription and consumption products.
products:
  - Revenue Cloud
release: "264"
---
# Weekly Proration Examples

Demonstrates how the system calculates pricing based on a 7-day billing cycle, for subscription and consumption products.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note For the DayOfPeriod boundary field, 1 represents Monday, 2 represents Tuesday, and 7 represents Sunday. The system calculates weekly prices based on this boundary, starting each week on the selected day.

## Base Transaction Details (All Examples)

- Effective From: 2025-01-01
- Effective To: 2025-03-17
- Total Duration: 75 Days
- Proration Period: Weekly
- List Price: $12.01
- Quantity: 12

Calculation Logic: The system divides the total duration by 7 to get the number of weeks in the term, including any partial week, then multiplies the unit price by the quantity and by that number of weeks.

- Pricing Term Count: 75 / 7 = 10.71
- Subscription Price: $12.01 x 12 x 10.71 = $1,543.36