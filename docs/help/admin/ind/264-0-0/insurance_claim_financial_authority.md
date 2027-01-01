---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1dfc3772bf5387576291efef988fdabbbaf470db89a29659bbe68d7c0212f212
title: Financial Authority for Claim Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_financial_authority.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_financial_authority.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eaba940f373b9616e818dee8af8d11fd9fe1d48d7eefd43f599baff07daa108f
description: Control the amount that an adjuster can pay out for a claim by defining their financial authority. When a payment exceeds an adjuster’s authority, a request for authority is sent to a supervisor. The adjuster can complete the payment if the request is approved.
products:
  - Insurance
release: "264"
---
# Financial Authority for Claim Payments

Control the amount that an adjuster can pay out for a claim by defining their financial authority. When a payment exceeds an adjuster’s authority, a request for authority is sent to a supervisor. The adjuster can complete the payment if the request is approved.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

Financial authority limits the claim payments that each adjuster can make. You define a maximum approval amount for each adjuster by product and claim financial type (Claim Loss or Claim Expense). When an adjuster selects Pay or Pay Ex Gratia on a Claim Coverage Payment Detail (CCPD) record, Claims Management checks the adjuster's authority as of payment date.

Claims Management compares the adjusted amount of the payment detail with the adjuster’s authority.

- If the payment is within the adjuster’s authority or the adjuster’s authority isn’t defined, the payment proceeds subject to the policy limits.
- If the payment exceeds the adjuster’s authority, the CCPD record status changes to Pending Authority and the record is locked. An approval request goes to the adjuster’s manager or supervisor.
- If the approver's own authority is insufficient or undefined, the request escalates up the management hierarchy. An approver whose authority is undefined receives a notification.
- If the approver has sufficient authority and approves the request, the status changes to Authority Approved. After approval, the adjuster must initiate payment again and the payment proceeds subject to the policy limits.
- If an approver rejects the request, the payer has no manager, or no approver in the hierarchy has sufficient authority, the status changes to Authority Denied. The submitter receives a notification.

Claims Management includes a flow approval process, Claims: Process Financial Authority Approval Requests, to automate the routing of financial authority requests for approval. For more information on flow approval processes, see [Automate Your Approvals with Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&type=5&language=en_US). Review the flow approval process and the associated flows and customize them as necessary.

## Financial Authority and Policy Limits

Financial authority and policy limits are separate controls. Financial authority checks whether the person who makes the payment can authorize the amount. Policy limits check whether the policy covers the amount. When a payment exceeds a policy limit, the system blocks the payment. When a payment exceeds a user's authority, the system holds the payment for approval instead. The authority check runs first.

- **[Set Up Financial Authority](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_set_up_financial_authority.htm&release=264.0.0&type=5)**  
    Map status values to actions. Define an adjuster's financial authority. Configure the flow approval process that routes payments that exceed an adjuster's financial authority to a supervisor for review.