---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e68c8d087677d5ef56b92b065a3be5b6a011c41893449b75c3a8b6171a01bdff
title: Skip Termed Child Products During a Subscription Bundle Renewal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_billing_skip_termed_child_renewal.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_skip_termed_child_renewal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e34e6f1e33fe514db51d7aa757695de205498fafeb510b4a9d3e3e282d898a49
description: Renew a subscription bundle without including its termed child products. The skipped termed child products stay active until they reach their original end date, and no new charge, credit, or cancellation billing schedule is created. Previously, removing a termed child product at renewal created a cancellation billing schedule and issued a credit for only one day.
products:
  - Cross Cloud
release: "264"
---
# Skip Termed Child Products During a Subscription Bundle Renewal

Renew a subscription bundle without including its termed child products. The skipped termed child products stay active until they reach their original end date, and no new charge, credit, or cancellation billing schedule is created. Previously, removing a termed child product at renewal created a cancellation billing schedule and issued a credit for only one day.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Advanced or Revenue Cloud Billing license.

**Who:** This feature is available to users with the Billing Admin permission set and Billing Operations User permission set.

#### See Also

- [_Salesforce Release Notes_: **Renew a Bundle Without Renewing a Termed Child Component**](https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_skip_child_component_renewal.htm&language=en_US)