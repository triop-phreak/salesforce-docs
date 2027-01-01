---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1ca57a3986c2caea00299c71e4966d3761c10285b522203f4d503fbfc5f64b9
title: Work with Claim Financials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_work_clm_fin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_work_clm_fin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc09217c9117d55a700b8c13a432300b67da2c9489166a65cc8596b7cecf07d7
description: Claims adjusters can get a quick overview of claims and related tasks, and then dive into the management of individual claims.
products:
  - Insurance
release: "264"
---
# Work with Claim Financials

Claims adjusters can get a quick overview of claims and related tasks, and then dive into the management of individual claims.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

If your admin defines your financial authority, a payment that exceeds your authority isn't processed right away. The payment detail status changes to Pending Authority while an approver reviews the request. After approval, the status changes to Authority Approved, and you can complete the payment. If an approver rejects the request or no approver has sufficient authority to approve the payment, the status changes to Authority Denied. For more information, see [Financial Authority for Claim Payments](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_financial_authority.htm&release=264.0.0&type=5 "Control the amount that an adjuster can pay out for a claim by defining their financial authority. When a payment exceeds an adjuster’s authority, a request for authority is sent to a supervisor. The adjuster can complete the payment if the request is approved.") and [Perform Actions on Payment Details](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perform_actions_on_payment_details.htm&release=264.0.0&type=5 "A claim adjuster can pay, cancel, or delete payment details for a coverage. A payment that exceeds the adjuster's financial authority is held for approval. The adjuster can complete the payment after a supervisor approves the request. The payment is denied if a supervisor rejects the request or doesn’t have sufficient authority to approve the payment.").

- **[Open Coverages on a Claim](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_claim_adjuster_workflow.htm&release=264.0.0&type=5)**  
    Coverages are the financial building blocks of a claim. Claim coverages are opened systematically through product rules that run at the end of the FNOL flow . Claim coverages can also be opened by claim adjusters on existing claims. The Verify Policy Coverage API validates coverage applicability and loss date to ensure compliance and accurate financial management of the claim. After a claim coverage is opened, claims adjusters can actively track losses, payments, and expenses associated with that specific coverage. This enables them to manage the financial aspects of the claim efficiently and ensure accurate record keeping.
- **[Claim Financials Dashboard](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_financial_dashboard.htm&release=264.0.0&type=5)**  
    Claim adjusters rely on real-time metrics, such as available limits and outstanding claim balances, to improve their decision-making process. When a specific Coverage is selected in the Claim Financials tab, a side panel appears with the overall loss summary and the current standings. This visualization enables adjusters to quickly assess and respond to claims with greater accuracy and efficiency. It streamlines the claims process, reduces errors, and ultimately helps adjusters make informed decisions swiftly.
- **[Add Claim Loss Item Payments](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_add_loss_item.htm&release=264.0.0&type=5)**  
    Claims adjusters enter payment details when they intend to issue a payment for an item or injury involved in a claim.
- **[Add Claim Expense Item Payments](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_add_expense_item.htm&release=264.0.0&type=5)**  
    A claims adjuster can add new expense payment details to an open claim coverage.
- **[Perform Actions on Payment Details](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perform_actions_on_payment_details.htm&release=264.0.0&type=5)**  
    A claim adjuster can pay, cancel, or delete payment details for a coverage. A payment that exceeds the adjuster's financial authority is held for approval. The adjuster can complete the payment after a supervisor approves the request. The payment is denied if a supervisor rejects the request or doesn’t have sufficient authority to approve the payment.
- **[Pay Claim Coverage Payment Details in Bulk](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_bulk_pay_ccpd.htm&release=264.0.0&type=5)**  
    Pay multiple claim coverage payment details (CCPDs) at once from the Claim Financials tab instead of paying each record individually. Bulk payment processes records in the background, and you receive a notification when processing finishes.
- **[Manage Claim Financials](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_manage_financials_data_grid.htm&release=264.0.0&type=5)**  
    Provide a consolidated view of all financial items in the Claim Financial component.
- **[Review Financial Authority Approval Requests](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_review_authority_requests.htm&release=264.0.0&type=5)**  
    Review a claim payment request assigned to you, and approve or reject it. The process checks your authority before it approves the payment, and routes requests that exceed your limit to the next approver.