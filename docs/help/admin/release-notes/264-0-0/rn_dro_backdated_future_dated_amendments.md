---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c1309930611bd23f28e34232fd867a52072f4716cd4d764ad9815289df82970
title: Orchestrate Backdated and Future-Dated Contract Changes Automatically
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_dro_backdated_future_dated_amendments.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_backdated_future_dated_amendments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92e937d51b40f0319f865dc3b42886574bd4ea57c1b024c83649f28666c68e96
description: Fulfill amendments, renewals, and cancellations with past or future effective dates, and roll back future-dated changes in assets before they take effect. During decomposition, Dynamic Revenue Orchestrator evaluates the future state of each fulfillment asset to make sure that fulfillment actions, quantities, and dates reflect the correct time period, even for complex subscriptions and multiyear deals. Time-aware fulfillment assets capture quantities and attributes for each time period to guarantee correct provisioning based on the effective date rather than the submission date.
products:
  - Cross Cloud
release: "264"
---
# Orchestrate Backdated and Future-Dated Contract Changes Automatically

Fulfill amendments, renewals, and cancellations with past or future effective dates, and roll back future-dated changes in assets before they take effect. During decomposition, Dynamic Revenue Orchestrator evaluates the future state of each fulfillment asset to make sure that fulfillment actions, quantities, and dates reflect the correct time period, even for complex subscriptions and multiyear deals. Time-aware fulfillment assets capture quantities and attributes for each time period to guarantee correct provisioning based on the effective date rather than the submission date.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Advanced license.

**How:** On an amendment, renewal, or cancellation order, specify an effective date. To reverse a future change, submit a rollback order. Dynamic Revenue Orchestrator handles time-aware line item generation upon submission.

#### See Also

- [_Salesforce Help_: Considerations for Backdated Changes in Dynamic Revenue Orchestrator](https://help.salesforce.com/s/articleView?id=ind.dro_considerations_for_backdated_changes_in_dynamic_revenue_orchestrator.htm&language=en_US)