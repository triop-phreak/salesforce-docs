---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 658420217714f14947d33ee755d438b2bb51f2eae3926583c3efcac17e07e491
title: Ramp Deals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_ramp_deals.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ramp_deals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6008520f356384df0ace1ad5192f27723803a823b18c080819950ce43bca29ba
description: Enhance pricing accuracy and billing flexibility for multiyear ramp deals. Apply compound price uplifts to match enterprise escalation patterns, and backdate amendments, renewals, and cancellations to correct billing for past periods.
products:
  - Cross Cloud
release: "264"
---
# Ramp Deals

Enhance pricing accuracy and billing flexibility for multiyear ramp deals. Apply compound price uplifts to match enterprise escalation patterns, and backdate amendments, renewals, and cancellations to correct billing for past periods.

- **[Backdate Amendments, Renewals, and Cancellations for Ramp Deals to Adjust Billing](https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_backdated_arc_for_ramps.htm&release=264.0.0&type=5)**  
    Sales reps can now set past effective dates on amendments, renewals, and cancellations for ramped assets. Previously, these transactions required effective dates of today or later, and teams had no way to correct billing for past periods in Salesforce.
- **[Apply Compound Price Uplifts to Multiyear Ramp Deals to Adjust Pricing Over Time](https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_ramp_deal_compound_uplift.htm&release=264.0.0&type=5)**  
    Select between standard and compound uplift modes for multiyear ramp deals. Standard uplift applies a fixed percentage against the original list price for every segment. Compound uplift builds each segment's price on the net price from the prior segment to match the annual escalation pattern common in enterprise contracts.