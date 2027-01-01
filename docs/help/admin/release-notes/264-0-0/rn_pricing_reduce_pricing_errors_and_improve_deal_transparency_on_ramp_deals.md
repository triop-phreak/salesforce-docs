---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34a6aa3daa3ee4d4cab59829541595b27e48a120b9526770630d1e31f674d212
title: Reduce Pricing Errors and Improve Deal Transparency on Ramp Deals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_pricing_reduce_pricing_errors_and_improve_deal_transparency_on_ramp_deals.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pricing_reduce_pricing_errors_and_improve_deal_transparency_on_ramp_deals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cd7fb2f982bbc10827439a7b785b8ad4b74834379b6226bab18b0b85b29ba81
description: "Calculate each segment's price uplift from the previous segment's uplift percentage instead of the original list price. Previously, uplifts on a ramp deal were always calculated from the product's original list price, so a 3-year deal with a $100 list price and a 10% annual uplift increased by $10 every year. Many multi-year agreements instead call for uplifts that compound: each year's increase applies to the prior year's already-uplifted price, not the original list price. Without compounding, sales teams calculated these prices manually outside the system, creating a risk of errors and reducing deal transparency for approvers."
products:
  - Cross Cloud
release: "264"
---
# Reduce Pricing Errors and Improve Deal Transparency on Ramp Deals

Calculate each segment's price uplift from the previous segment's uplift percentage instead of the original list price. Previously, uplifts on a ramp deal were always calculated from the product's original list price, so a 3-year deal with a $100 list price and a 10% annual uplift increased by $10 every year. Many multi-year agreements instead call for uplifts that compound: each year's increase applies to the prior year's already-uplifted price, not the original list price. Without compounding, sales teams calculated these prices manually outside the system, creating a risk of errors and reducing deal transparency for approvers.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**How:** From the App Launcher, find and select **Pricing Procedures**. In your pricing procedure, on the Price Revision pricing element, select the compounding calculation method. To control uplift percentages by product, region, or term, use decision table rules together with the new UpliftCalculationMethod context tag.

#### See Also

- [_Salesforce Help_: Use the Price Revision Element in a Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_use_the_price_revision_element_in_a_pricing_procedure.htm&language=en_US)