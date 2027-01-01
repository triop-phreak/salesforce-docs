---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b76690a2368043151e1633e83057fa6dd8ac613e228f4077fc633f687355118d
title: Automate Compound Price Uplifts for Multiyear Ramp Deals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_billing_price_uplifts_for_multiyear_ramp_dealsxml.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_price_uplifts_for_multiyear_ramp_dealsxml.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6e35ac41c229fee8e17ef9b2afda46ac69d8f12030aada5aa33e5ee91413588
description: Compound uplift builds each ramp segment's price on the net price of the segment before it, not the original list price. Multiyear deals no longer need manual, error-prone uplift calculations outside Salesforce, and deal approvers get an accurate number right away. The same compounding logic carries through amendments and renewals, and billing schedules reflect the compounded price automatically once you activate the order.
products:
  - Cross Cloud
release: "264"
---
# Automate Compound Price Uplifts for Multiyear Ramp Deals

Compound uplift builds each ramp segment's price on the net price of the segment before it, not the original list price. Multiyear deals no longer need manual, error-prone uplift calculations outside Salesforce, and deal approvers get an accurate number right away. The same compounding logic carries through amendments and renewals, and billing schedules reflect the compounded price automatically once you activate the order.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Advanced license.

**How:** To turn on compound uplift for new ramp schedules, from Setup, enter Revenue Settings in the Quick Find box, select **Revenue Settings**, and turn on Advanced Transaction Detail Line Pricing. Then set Ramp Uplift Type to Compound Uplift. The existing default, Standard Uplift, stays in place until you change it, and sales reps can't override this setting unless you grant edit access at the ramp schedule or segment level. Billing schedules pick up the calculated price automatically when you activate the order, so no separate billing configuration is required.

#### See Also

- [Apply Compound Price Uplifts to Multiyear Ramp Deals to Adjust Pricing Over Time](https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_ramp_deal_compound_uplift.htm&release=264.0.0&type=5 "Select between standard and compound uplift modes for multiyear ramp deals. Standard uplift applies a fixed percentage against the original list price for every segment. Compound uplift builds each segment's price on the net price from the prior segment to match the annual escalation pattern common in enterprise contracts.")
- [Reduce Pricing Errors and Improve Deal Transparency on Ramp Deals](https://help.salesforce.com/s/articleView?id=release-notes.rn_pricing_reduce_pricing_errors_and_improve_deal_transparency_on_ramp_deals.htm&release=264.0.0&type=5 "Calculate each segment's price uplift from the previous segment's uplift percentage instead of the original list price. Previously, uplifts on a ramp deal were always calculated from the product's original list price, so a 3-year deal with a $100 list price and a 10% annual uplift increased by $10 every year. Many multi-year agreements instead call for uplifts that compound: each year's increase applies to the prior year's already-uplifted price, not the original list price. Without compounding, sales teams calculated these prices manually outside the system, creating a risk of errors and reducing deal transparency for approvers.")