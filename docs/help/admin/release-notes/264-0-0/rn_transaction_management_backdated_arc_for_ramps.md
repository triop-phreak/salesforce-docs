---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27ce477b226eb562dba4bd9f14c94abe85e5f8a3fae6c5e311bb971bfab77593
title: Backdate Amendments, Renewals, and Cancellations for Ramp Deals to Adjust Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_transaction_management_backdated_arc_for_ramps.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_backdated_arc_for_ramps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2141a80ce0e745995af122a3177ac5c7157227a49f03291cbe499bf76305d60d
description: Sales reps can now set past effective dates on amendments, renewals, and cancellations for ramped assets. Previously, these transactions required effective dates of today or later, and teams had no way to correct billing for past periods in Salesforce.
products:
  - Cross Cloud
release: "264"
---
# Backdate Amendments, Renewals, and Cancellations for Ramp Deals to Adjust Billing

Sales reps can now set past effective dates on amendments, renewals, and cancellations for ramped assets. Previously, these transactions required effective dates of today or later, and teams had no way to correct billing for past periods in Salesforce.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**Why:** Multiyear ramp deals don't always get amended, renewed, or canceled on the exact day a contract change takes effect. When an issue causes a transaction delay past the intended date, sales reps can now set a past effective date to correct the record.

**How:** Create the amendment, renewal, or cancellation quote from the ramp asset record in Revenue Cloud. Set the effective date or renewal start date to any past date on or after the asset's lifecycle start date.