---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1ad776b65eda729df920b8889d0331f357372f0e6be062a0446245b5b92b043
title: Configure Financial Workflows with Claim Payment Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_financial_workflows_with_claim_payment_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_financial_workflows_with_claim_payment_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b62e75d447d3591d843c19dab32e7de45aed7fc8d9f46a8c2760de8ff2d78ac
description: A flexible framework supports standard and custom financial workflows based on the status of claim payments. Use the framework to provide a full slate of financial actions to claims adjusters, from initial payments, through approval processes and payment issuance, to payment cancellations.
products:
  - Insurance
release: "264"
---
# Configure Financial Workflows with Claim Payment Actions

A flexible framework supports standard and custom financial workflows based on the status of claim payments. Use the framework to provide a full slate of financial actions to claims adjusters, from initial payments, through approval processes and payment issuance, to payment cancellations.

Administrators can:

- Configure payment detail status values: Open, Pending Authority, Authority Approved, Ex Gratia Approved, and Paid.
- Configure relevant payment actions to show users for each payment detail status: Edit, Delete, Pay, Request Financial Authority, Request Ex Gratia Approval, and Cancel Payment.
- Launch a back-end process or user interface when users click a specific payment action. For example, an integration procedure can change a payment detail status to Pending Authority, and then invoke an approval process.
- Seamlessly embed workflows into the existing Claim Financials user interface.

After everything is configured, claims adjusters can choose from a list of payment actions tailored for each status. Approval requests and payment cancellation processes kick off automatically.

**Where:** Available in Spring '22 and later releases.

**Why:** Folding your financial processes into the claims workflow can reduce project implementation costs, tighten financial controls, and improve user adoption of claims financial tools.

**How:** Configure payment detail statuses and payment actions for each status. Then configure processes to run when users click a specific payment action.

Claims adjusters see the appropriate payment actions for each payment detail. If a user selects several payment details, the only actions available to click are those that apply to all selected payment details based on status.

## See Also

[Configure Payment Actions Based on Claim Payment Status](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_payment_actions_based_on_claim_payment_status_619416.htm&release=264.0.0&type=5 "Use a flexible framework to provide a full slate of financial actions to claims adjusters. The framework supports standard and custom financial workflows based on the status of claim payments. Configure payment actions to support initial payments, approval processes and payment issuance, and payment cancellations.")