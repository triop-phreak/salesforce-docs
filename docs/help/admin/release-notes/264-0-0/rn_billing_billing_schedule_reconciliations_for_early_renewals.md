---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f66ade5b46421cf614160d1ddc775275266633fc7c3ad8f1e4ba8715e1e907ad
title: Automate Billing Schedule Reconciliations for Early Renewals of Future-Dated Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_billing_billing_schedule_reconciliations_for_early_renewals.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_billing_schedule_reconciliations_for_early_renewals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60d2c0d0223e93148d031bfa0eb72a0ca8723676659db61f3325e137da5a3dd4
description: Eliminate manual financial reconciliation when customer contracts undergo early renewals for future-dated orders. Billing automatically detects transactions with superseded timelines and issues a negative billing schedule to eliminate the risk of double-billing. Simultaneously, Billing generates a new positive billing schedule for the updated renewal to maintain billing accuracy.
products:
  - Cross Cloud
release: "264"
---
# Automate Billing Schedule Reconciliations for Early Renewals of Future-Dated Orders

Eliminate manual financial reconciliation when customer contracts undergo early renewals for future-dated orders. Billing automatically detects transactions with superseded timelines and issues a negative billing schedule to eliminate the risk of double-billing. Simultaneously, Billing generates a new positive billing schedule for the updated renewal to maintain billing accuracy.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Advanced or Revenue Cloud Billing license.

**Who:** Your users need the Billing Admin permission set to create billing schedules.

**How:** To create a billing schedule, from the App Launcher, find and select **Orders**. Open an order and activate it.

#### See Also

- [_Salesforce Release Notes_: Stack Renewals on Termed Assets with an Active Future-Dated Renewal](https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_renewal_stacking_of_termed_assets.htm&language=en_US)