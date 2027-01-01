---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80ab446f4e140510e694856a60b5c9b6a4ee269f416f6267f1a45583e13ebcb9
title: Adjust Ship and Debit Claim Amounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_claim_adjust.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_claim_adjust.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6c66db7f741616f697a715ca65b5ac0e5808be0e3eb28c052e398d663814865
description: Ship and debit claim analysts can adjust the calculated amount of a rebate claim and get the adjustment approved. They can create adjustments to account for the changes in incentive terms, inflation, enrollment fees, previous balances, and so on. Adjustments can be submitted for approval by using the standard approval process.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Adjust Ship and Debit Claim Amounts

Ship and debit claim analysts can adjust the calculated amount of a rebate claim and get the adjustment approved. They can create adjustments to account for the changes in incentive terms, inflation, enrollment fees, previous balances, and so on. Adjustments can be submitted for approval by using the standard approval process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in <strong>Developer</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Ship and Debit Process Management enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40812e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40812e63 ">To create a Ship and Debit Program:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40812e63 ">Ship and Debit Process Management User permission set</td>

          </tr>
        </tbody>
      </table>

Make sure that your Salesforce admin added the Rebate Claim Adjustment related list to the Rebate Claim page layout.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note You can’t create adjustments for rebate claims in the Approved or Rejected statuses.

1. On a Rebate Claim record, click **New** in the Adjustments related list.
2. Enter a name for the adjustment.
3. Specify the rebate claim record to be adjusted.
    
    This field is automatically populated when you create adjustments from the Adjustments related list of a rebate claim.
4. Specify the amount to be adjusted from the current payout amount.
    
    You can enter a positive or negative value.
5. Enter any comments for the adjustment.
6. Specify the status of the adjustment.
    
    - Under Review
    - Approved
    - Rejected
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)
    
    Note After a rebate claim adjustment is approved or rejected, you can’t update it.
7. Save your changes.
    
    You can view the sum of all adjustments made for a rebate claim on the Total Adjustment Amount field on the Rebate Claim record. Rejected adjustments aren’t considered in the total adjustment amount.