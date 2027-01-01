---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a84923061e67d90ddaa61dadb34c40cec6a1b60d6c3e6ed983646786fa749e31
title: Billing Schedules and Billing Arrangements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_billing_schedules_arrangements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_schedules_arrangements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9aa70ddbc92b017a42922c7263f9749b0b0af604293fa65e0267aa64d900dfb9
description: Amend billing frequencies on existing subscriptions or orders. Bill weekly or bill at custom intervals that span longer periods. Skip charges for periods that fall within a future-dated suspension, surface ramp segment identifiers on billing schedules for new-sale ramp deals, and automatically compute price uplifts on multiyear ramp deals, and reconcile billing schedules for early renewals of future-dated orders. Renew a subscription bundle without its termed child products.
products:
  - Cross Cloud
release: "264"
---
# Billing Schedules and Billing Arrangements

Amend billing frequencies on existing subscriptions or orders. Bill weekly or bill at custom intervals that span longer periods. Skip charges for periods that fall within a future-dated suspension, surface ramp segment identifiers on billing schedules for new-sale ramp deals, and automatically compute price uplifts on multiyear ramp deals, and reconcile billing schedules for early renewals of future-dated orders. Renew a subscription bundle without its termed child products.

- **[Change Billing Frequency on Active Subscriptions Anytime](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_change_frequency_arc.htm&release=264.0.0&type=5)**  
    Your sales reps can now update the billing frequency of an active subscription, from any cadence to any other, such as monthly to annual billing or vice versa, without canceling or recreating the subscription. When your sales reps make a zero-quantity amendment to update the billing frequency, Billing automatically prorates the charges and applies the new billing cadence from the effective date. With the Revenue Cloud Billing license, your billing ops team can also update the frequency by using the Create Standalone Billing Schedules API with added flexibility to set the billing start month.
- **[Support Flexible Billing With Weekly Cadences](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_weekly_cycle.htm&release=264.0.0&type=5)**  
    Serve customers who prefer frequent billing cycles, whether it’s every week or every 6 weeks, by selecting weekly frequency on quotes and orders. Billing automatically prorates the billing period amounts and generates billing schedules for the chosen weekly cadence.
- **[Bill Every Few Weeks, Months, or Years Instead of Every Term](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_term_units.htm&release=264.0.0&type=5)**  
    Your sales reps can now set up flexible subscriptions billing terms whether it's every three weeks, every five months, or every two years. For example, to bill a subscription every three months, your sales reps can set the billing frequency to monthly and billing term to 3 on the order product. Billing automatically calculates the correct amount for the combined period and sets the next billing date accordingly.
- **[Honor Future-Dated Billing Suspensions During Invoicing](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_future_dated_suspensions.htm&release=264.0.0&type=5)**  
    Process future-dated invoices while honoring billing suspensions as of the target date rather than the run date. If the target date falls in the suspension time frame, billing period items aren't created for the suspended period, eliminating the need to backdate suspensions to prevent charges during suspension.
- **[Automate Billing Schedule Reconciliations for Early Renewals of Future-Dated Orders](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_billing_schedule_reconciliations_for_early_renewals.htm&release=264.0.0&type=5)**  
    Eliminate manual financial reconciliation when customer contracts undergo early renewals for future-dated orders. Billing automatically detects transactions with superseded timelines and issues a negative billing schedule to eliminate the risk of double-billing. Simultaneously, Billing generates a new positive billing schedule for the updated renewal to maintain billing accuracy.
- **[Skip Termed Child Products During a Subscription Bundle Renewal](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_skip_termed_child_renewal.htm&release=264.0.0&type=5)**  
    Renew a subscription bundle without including its termed child products. The skipped termed child products stay active until they reach their original end date, and no new charge, credit, or cancellation billing schedule is created. Previously, removing a termed child product at renewal created a cancellation billing schedule and issued a credit for only one day.
- **[Track Ramp Deal Details on Billing Schedules](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_track_ramp_deal_details.htm&release=264.0.0&type=5)**  
    See ramp identifiers on billing schedules for new-sale ramp deals. Billing populates ramp-specific fields, such as Ramp ID, Segment ID, Segment Name, and Segment Type, to identify ramp segments and explain pricing details.
- **[Automate Compound Price Uplifts for Multiyear Ramp Deals](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_price_uplifts_for_multiyear_ramp_dealsxml.htm&release=264.0.0&type=5)**  
    Compound uplift builds each ramp segment's price on the net price of the segment before it, not the original list price. Multiyear deals no longer need manual, error-prone uplift calculations outside Salesforce, and deal approvers get an accurate number right away. The same compounding logic carries through amendments and renewals, and billing schedules reflect the compounded price automatically once you activate the order.