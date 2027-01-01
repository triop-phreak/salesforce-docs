---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ca19ee8757b98c00f397489d834bfeae366854ead443da57af9e48549c46c47
title: Perform Actions on Payment Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_perform_actions_on_payment_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perform_actions_on_payment_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eeb6d3fe53447dbe860000b8a1248548eb47da2a25481f80686d0589e49387d3
description: A claim adjuster can pay, cancel, or delete payment details for a coverage. A payment that exceeds the adjuster's financial authority is held for approval. The adjuster can complete the payment after a supervisor approves the request. The payment is denied if a supervisor rejects the request or doesn’t have sufficient authority to approve the payment.
products:
  - Insurance
release: "264"
---
# Perform Actions on Payment Details

A claim adjuster can pay, cancel, or delete payment details for a coverage. A payment that exceeds the adjuster's financial authority is held for approval. The adjuster can complete the payment after a supervisor approves the request. The payment is denied if a supervisor rejects the request or doesn’t have sufficient authority to approve the payment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d132594e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d132594e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

- For Loss type claims, the Cancel action invokes the Cancel CCPD API that reverses the insurance policy limit tracking data to roll back the policy limit consumption. In addition to this, the API also deactivates any Claim Coverage Payment Adjustment (CCPA) records created due to the initial adjustments.
- The Pay action handles the processing of payments for CCPD records. It invokes the Pay CCPD API that first checks your financial authority on the payment date. If your authority is insufficient, the API changes the CCPD status to Pending Authority and creates an approval request instead of processing the payment. If your authority is sufficient, or no financial authority record matches you, the API checks policy limits to make sure the adjusted amount doesn't exceed the available limits. If the limits are within the threshold, the API processes the payment, creates Insurance Policy Limit Tracking records to account for limit consumption, and updates the payment summary. If any limit-based attribute is exceeded, the system blocks the payment.
- The Delete action invokes the Delete CCPD API that removes the unpaid claim coverage payment details by updating the CCPD record status to Deleted. It also reverses the insurance policy limit tracking data to roll back consumption for the type Loss. In addition to this, it also deactivates any CCPAs created due to the initial adjustments.
- For loss type claims, the Edit action calls the Edit Claim Coverage Payment Detail API that recalculates the adjusted amount and policy limit consumption. The API creates insurance policy limit tracking records to roll back previous consumption and track the revised consumption, deactivates old claim coverage payment adjustment records and creates new records for revised adjustment. Finally, the API updates the details in the claim coverage payment detail record. For expense type claims, the API updates the details in the claim coverage payment detail record without recalculating the adjustments or limits.
- For loss type claims, the Pay Ex Gratia action calls the Pay Ex Gratia API. The API first checks your financial authority on the payment date. If your authority is insufficient, the API changes the CCPD status to Pending Authority and creates an approval request instead of processing the payment. If your authority is sufficient, or no financial authority record matches you, the API creates insurance policy limit tracking records to track limit consumption up to the permitted threshold. In the claim coverage payment detail record, the API saves the excess amount or units authorized and the reason that the adjuster provides, and sets the status of the record to Paid Ex Gratia.
- A payment can have one of these financial authority statuses.
    - Pending Authority: The payment is waiting for an approver's review.
    - Authority Approved: An approver approved the payment, but you must perform the Pay action again to complete the payment.
    - Authority Denied: The payment wasn't approved.
- To pay multiple CCPD actions at once, see [Pay Claim Coverage Payment Details in Bulk](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_bulk_pay_ccpd.htm&release=264.0.0&type=5 "Pay multiple claim coverage payment details (CCPDs) at once from the Claim Financials tab instead of paying each record individually. Bulk payment processes records in the background, and you receive a notification when processing finishes.").

1. From the App Launcher, find and select **Claims**.
2. Select a claim from the list view.
3. Navigate to the Claim Financials tab.
4. Click the **Losses** or **Expenses** tab.
5. Click the action dropdown on a specific CCPD row.
6. Select an available action such as Pay, Cancel, or Delete.
    
    After you take action, the loss or expense item status changes to reflect the next step in the financial workflow. If a payment exceeds your financial authority, the status changes to Pending Authority, and no other actions are allowed until the request is resolved.

Actions can be conditional based on the status of the claim coverage payment detail record. For example, Cancel appears only if the record status is Paid. The Edit action only applies if the record status is Draft. The Pay action, and the Pay Ex Gratia action for Loss payments, apply if the record status is Draft or Authority Approved. A Pending Authority record has no actions.