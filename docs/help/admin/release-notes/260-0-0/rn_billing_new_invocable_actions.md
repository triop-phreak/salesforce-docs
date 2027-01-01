---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6883d82dd8a065ed356d8f832a48003fa4c8217025200127eabff2770586a9de
title: New Invocable Actions in Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_billing_new_invocable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_new_invocable_actions.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95be5cd07f6308dfada3346f872e8d243b955c84af2bf5ec535441171a5079aa
description: Improve financial accuracy and reduce manual effort by automating the credit and payment application and the credit memo voidance processes.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New Invocable Actions in Billing

Improve financial accuracy and reduce manual effort by automating the credit and payment application and the credit memo voidance processes.

Apply payments and credits to posted invoices by adhering to specified rules

Use the new applyPaymentsAndCreditsByRules action.

Void a posted credit memo to a credit memo

Use the new voidPostedCreditMemo action.

Generate a comprehensive statement for a specified account

Use the new generateStatementOfAccount action.

Issue credit memos for disputed invoices

Use the new blngDsptIssueCreditMemo action.

Update the due date on an invoice

Use the new blngSvcExtendInvoiceDueDate action.

Suspend or resume the billing of an account

Use the new blngSvcSuspendBilling action.

Update the Bill to Contact detail on an invoice

Use the new blngSvcUpdateBillToContact action.

#### See Also

- [Apex: New and Changed Items](https://help.salesforce.com/s/articleView?id=release-notes.rn_apex_nc.htm&release=260&type=5 "These classes, enums, and interfaces are new or have changes.")
- [_Revenue Cloud Developer Guide_: Billing Standard Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/billing_invocable_actions_parent.htm)
- [IssueCreditMemo Namespace](https://help.salesforce.com/s/articleView?id=release-notes.rn_apex_issuecreditmemo_namespace.htm&language=en_US)