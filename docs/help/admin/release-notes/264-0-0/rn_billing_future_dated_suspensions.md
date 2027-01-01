---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44fc79b9ab797f40e811e5c7d9162dd07ddb3e18653d6ffe4c6569782ffda879
title: Honor Future-Dated Billing Suspensions During Invoicing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_billing_future_dated_suspensions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_future_dated_suspensions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9da28af912fe25f615750c7dda716bee77d655a468e42dcdb154a278ec0ee97b
description: Process future-dated invoices while honoring billing suspensions as of the target date rather than the run date. If the target date falls in the suspension time frame, billing period items aren't created for the suspended period, eliminating the need to backdate suspensions to prevent charges during suspension.
products:
  - Cross Cloud
release: "264"
---
# Honor Future-Dated Billing Suspensions During Invoicing

Process future-dated invoices while honoring billing suspensions as of the target date rather than the run date. If the target date falls in the suspension time frame, billing period items aren't created for the suspended period, eliminating the need to backdate suspensions to prevent charges during suspension.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Advanced or Revenue Cloud Billing license.

**Who:** To suspend and resume billing, you need the Billing Admin permission set, or the Billing Operations User permission set, or the Billing Customer Service User permission set.

**How:** From the quick actions menu of the Account record or the Billing Schedule Group record that you want to suspend, click **Suspend Billing**. You can also use the Suspend and Resume Billing APIs.

#### See Also

- [_Salesforce Help_: Understand Billing Suspensions and Target Date](https://help.salesforce.com/s/articleView?id=ind.billing_understand_billing_suspensions_and_target_date.htm&language=en_US)