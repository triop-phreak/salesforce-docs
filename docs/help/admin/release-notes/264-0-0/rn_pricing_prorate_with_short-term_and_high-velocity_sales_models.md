---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76e61ec8f8399da966a2810fe6097e84e817d5ca67139a524b7d7251a611b0e9
title: Prorate with High-Velocity and Short-Term Sales Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_pricing_prorate_with_short-term_and_high-velocity_sales_models.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pricing_prorate_with_short-term_and_high-velocity_sales_models.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93704a7034d9f340ac71df4ca5e7697b411fdfb873d62697804840feb4b73def
description: Set Weekly as the proration frequency for a product to align subscription pricing with short-term service contracts and high-velocity consumption models. Previously, the system supported only annual, semiannual, quarterly, or monthly cycles. When you set a product's proration frequency to weekly, the pricing engine calculates the subtotal by multiplying the unit price by the number of 7-day cycles in the term, including partial weeks.
products:
  - Cross Cloud
release: "264"
---
# Prorate with High-Velocity and Short-Term Sales Models

Set Weekly as the proration frequency for a product to align subscription pricing with short-term service contracts and high-velocity consumption models. Previously, the system supported only annual, semiannual, quarterly, or monthly cycles. When you set a product's proration frequency to weekly, the pricing engine calculates the subtotal by multiplying the unit price by the number of 7-day cycles in the term, including partial weeks.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**How:** From the App Launcher, find and select **Products**. To calculate subtotals based on a 7-day cycle, select **Weekly** as the proration frequency on a subscription or consumption product record.

#### See Also

- [_Salesforce Help_: Weekly Proration Examples](https://help.salesforce.com/s/articleView?id=ind.pricing_weekly_proration_examples.htm&language=en_US)