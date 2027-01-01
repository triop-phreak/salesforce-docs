---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 136a001df3c51874882e47b18c38a7ee20254c8984f130d9475359684a2bc4d3
title: Considerations for Claims Financials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_considr_for_using_claim_fincl.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_considr_for_using_claim_fincl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7314ebb996ba4cb008163ab4a0065df16b1b47e03611d8de1cce4d1799d89ea
description: Review these considerations related to Claims Financials.
products:
  - Insurance
release: "264"
---
# Considerations for Claims Financials

Review these considerations related to Claims Financials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

- Full multi-currency functionality including calculations for adjustments and limits isn't supported.
- If multi-currency is enabled, you see a currency dropdown, but backend processing defaults to the org's primary currency. For example, the primary currency is the USD.
- Creating or editing claim coverages may fail if the parent claim record lacks a properly set Loss Date and a link to an insurance policy.
- Use APIs to create a claim coverage without a mandatory participant. But these records may cause errors when viewed in the Claim Financials component due to validation.

## Bulk Payment

Before you run a bulk payment, review these considerations for processing limits, locking behavior, and failure handling. To pay multiple claim coverage payment details (CCPDs) at once, see [Pay Claim Coverage Payment Details in Bulk](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_bulk_pay_ccpd.htm&release=264.0.0&type=5 "Pay multiple claim coverage payment details (CCPDs) at once from the Claim Financials tab instead of paying each record individually. Bulk payment processes records in the background, and you receive a notification when processing finishes.").

- A single bulk payment request accepts a maximum of 10,000 CCPD records.
- Only CCPDs in Draft status qualify for bulk payment.
- Bulk payment groups CCPDs by original policy for processing, and groups run in parallel. Bulk payment processes records within a group sequentially to ensure accurate limit tracking.
- Bulk payment locks the CCPD records during processing. You can't make edits, individual payments, or cancellations on those records until processing completes.
- If a CCPD record within a policy group fails to process, bulk payment skips subsequent records in that group. Other policy groups in the same request continue processing independently.

## Payment Authority

Before you set up financial authority, review these considerations about how the system checks and routes payments. For more information, see [Financial Authority for Claim Payments](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_financial_authority.htm&release=264.0.0&type=5 "Control the amount that an adjuster can pay out for a claim by defining their financial authority. When a payment exceeds an adjuster’s authority, a request for authority is sent to a supervisor. The adjuster can complete the payment if the request is approved.").

- A financial authority record applies only if the user, product, financial type, CCPD Evaluation method, and effective dates match the payment. A loss payment uses the Claim Loss financial type. An expense payment uses the Claim Expense financial type. If more than one record matches, the system uses the record with the highest maximum approval amount.
- The financial authority check applies to both the Pay and Pay Ex-Gratia actions on Claim Coverage Payment Detail (CCPD) records.
- A payment amount equal to the maximum approval amount is within authority.
- A maximum approval amount of zero means that the user has no authority.
- The authority check runs when a payment detail is in Draft status. If no record matches the payer, the payment proceeds.
- If an approver has no matching record, the approver is notified and the request escalates to the approver's manager.
- If the adjuster or an approver has no manager and the request exceeds the user's authority, the status changes to Authority Denied and the submitter is notified.
- While a payment detail is in Pending Authority status, the record is locked.
- Approval doesn't pay the claim. The adjuster must attempt to pay again after the status changes to Authority Approved.
- Bulk payment checks financial authority for each CCPD record in a request separately.