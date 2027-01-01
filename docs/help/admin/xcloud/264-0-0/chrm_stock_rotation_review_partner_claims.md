---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c62adb604040b7f5dcf5a0c9b42217ce83110501718b48f27ee1006244e65916
title: Review Partner Claim Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_stock_rotation_review_partner_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_stock_rotation_review_partner_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8593f2f6829c5b9260911d3b5c81a932cf9d5bceb44063094d67583858d090ae
description: Once a partner submits their rotation quantities, the manufacturer (Stock Rotation Program Manager or Claim Analyst) must review the request.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Review Partner Claim Requests

Once a partner submits their rotation quantities, the manufacturer (Stock Rotation Program Manager or Claim Analyst) must review the request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Stock Rotation enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42104e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42104e63 ">To review stock rotation incentive claim request:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42104e63 ">Stock Rotation Claim Analyst User</td>

          </tr>
        </tbody>
      </table>

1. Open the SRE record and navigate to the Stock Rotation Execution Line Items (SRELI) list.
2. Review the Requested Quantity and the Stock Rotation Method (Scrap vs. Return).
3. Check the Banner Component at the top of the page to ensure the requested amounts do not exceed the partner's allocated budget.
4. Update Status:
    1. Accept: Use this status if the request is valid.
    2. Reject: Use this status if the request is invalid (e.g., the product is not eligible or the quantity is incorrect).
    3. Partner Action Pending: For Scrap requests, move the status to "Partner Action Pending." This triggers a notification for the partner to upload their "Proof of Scrap" file.
5. If it is a Scrap request:
    1. Open the Files related list on the line item.
    2. Review the uploaded Scrap Proof.
    3. Once verified, they manually move the status to Ready for Claim.
6. To run the Business Rules Engine (BRE), click **Simulate**. This calculates the potential payout based on the latest pricing without creating a permanent record.
7. To approve the payout, click **Generate Claim**. The status changes to Complete, creates the actual Rebate Claim record, and triggers the Accounting Subledger to log the credit or debit entries.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note In a Scrap workflow, the system automatically creates a Debit Ledger Entry for the Partner Unsold Inventory (PUI) record. This ensures the partner's on-hand stock levels are accurately reduced in the system upon approval.