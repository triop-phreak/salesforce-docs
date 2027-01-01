---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fcef5d3726c40204dc620e6817f62736ff2642351f35cd28d6d2cdaca9d40ca
title: Pay Claim Coverage Payment Details in Bulk
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_bulk_pay_ccpd.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_bulk_pay_ccpd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eadcff7bf5f47f76e9a7821a679c43ee1342325e982d8b64fab3332d0035a72b
description: Pay multiple claim coverage payment details (CCPDs) at once from the Claim Financials tab instead of paying each record individually. Bulk payment processes records in the background, and you receive a notification when processing finishes.
products:
  - Insurance
release: "264"
---
# Pay Claim Coverage Payment Details in Bulk

Pay multiple claim coverage payment details (CCPDs) at once from the Claim Financials tab instead of paying each record individually. Bulk payment processes records in the background, and you receive a notification when processing finishes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d247764e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d247764e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

Claim Coverage Payment Detail (CCPD) records must be in Draft status and not locked by another in-progress bulk-pay operation.

After you submit a request for bulk payment, the selected CCPD records are locked for processing. You can't edit, pay, cancel, or delete the records until they are processed.

Bulk Payment checks your financial authority for each CCPD record separately.

- If you have sufficient authority to pay a CCPD or don’t have a defined financial authority, the payment is processed based on the policy limits.
- If you lack the financial authority to pay a CCPD, its status changes to Pending Authority. A request for approval is sent up your supervisory hierarchy.
- If the request can’t be routed to a supervisor, the status changes to Authority Denied.

1. From the App Launcher, find and select **Claims**.
2. Select a claim from the list view.
3. Select the **Claim Financials** tab.
4. Select the **Losses** or **Expenses** tab depending on the type of payment details to pay.
5. Select one or more CCPD records by using the row checkboxes.
    
    To select all CCPD records under a coverage, select the coverage-level checkbox. Only the records with a Draft status are selectable.
6. Click **Pay All**.
    
    The Pay All action calls the Bulk Pay Claim Coverage Payment Details API. A message confirms whether the bulk pay request was accepted or not.

After a bulk pay request is accepted, you receive a notification when the CCPD records are processed. The notification reports whether the payment succeeded, failed, or succeeded partially. Check the status of each record after processing. The Pending Authority status indicates that the financial authority request is pending review. The Authority Approved status indicates that you’re authorized to make the payment. You can pay multiple CCPD records with an Authority Approved status together. The Authority Denied status indicates that a supervisor declined your request or the request couldn’t be routed to a supervisor with sufficient authority.

#### See Also

- [Considerations for Claims Financials](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_considr_for_using_claim_fincl.htm&release=264.0.0&type=5 "Review these considerations related to Claims Financials.")