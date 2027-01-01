---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4eaf904285477c318cf5b25ff376d136428cecdd762f74c34f62e734a386ea3b
title: New and Changed Invocable Actions in Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_billing_new_changed_invocable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_new_changed_invocable_actions.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42f84ac3490217c919818a4ece9f744cb8a2ebb346d43cce1890f2c9145ce9da
description: Provide more detailed account statements by including custom fields to meet unique reporting requirements. Also, automate the refund process and initiate dunning notifications to settle unpaid invoices without manual intervention.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Invocable Actions in Billing

Provide more detailed account statements by including custom fields to meet unique reporting requirements. Also, automate the refund process and initiate dunning notifications to settle unpaid invoices without manual intervention.

Initiate dunning email notifications for overdue invoices

Use the new blng\_dunning\_sendEmail action.

Automate refunds and settle invoice balances

Use the new automateRefund action.

Specify any custom fields to include in the account statement

Use the new `customFields` parameter on the existing generateAccountStatement action.

#### See Also

- [_Revenue Cloud Developer Guide_: Billing Standard Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/billing_invocable_actions_parent.htm)