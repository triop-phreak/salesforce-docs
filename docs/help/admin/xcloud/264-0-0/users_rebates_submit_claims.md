---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d9d2f97cda6dcbcb519107fd0552a93090a520232ac373bb57719f91ef000a3
title: Submit Rebate Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/users_rebates_submit_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.users_rebates_submit_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1c6c270dacafb4af9a69da5dc1bd32d941e494278392d2a9ce8878d861dea94
description: Customers and partners can input rebate claims either directly or from the Experience Cloud site. These documents can be validated against standard business rules, and partners and customers can edit and resubmit the claims if there are any errors.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Submit Rebate Claims

Customers and partners can input rebate claims either directly or from the Experience Cloud site. These documents can be validated against standard business rules, and partners and customers can edit and resubmit the claims if there are any errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32655e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32655e63 ">To submit claims</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32655e63 ">Rebate Management User permission set and Rebate Management for Experience Cloud Users
              permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Rebate Claims**.
2. Click **New**.
3. Provide values for the following fields and then save your work.
    
     
    | Field | Description |
    | --- | --- |
    | Claim Number | The reference number of the claim. |
    | Claim Date | The date of submission of the claim. |
    | Claimed By Account Number | The reference number of the account that’s submitting the claim. |
    | Claimed By Account | The account of the customer or partner who’s submitting the claim. |
    | Product Code | The reference number of the product. |
    | Product | The product for which the claim is submitted. |
    | Quantity | The quantity of the product for which the claim is submitted. |
    | Claim Amount | The total amount for which the rebate is being claimed. |
    | Program Reference Number | The reference number of the rebate program that's related to the claim. |
    | Reference Price Per Unit | The price that’s agreed-upon with the claimant for a unit of the product. |
    | Description | The description of the claim. |
    | Participating Account Number | The account related to the claim. When the claim is submitted by the channel partner, specify the account of the customer. When the claim is submitted by the customer, specify the account of the channel partner. |
    | Participating Account | The account that’s related to the claim as an end customer or a partner. |
    | Sale Price Per Unit | The price at which a unit of the product was sold. |
    | Resale Price Per Unit | The price at which a unit of the product was bought by the customer. |
    | Processing Status | The processing status of the rebate claim. |
    | Processing Status Message | The message with the details of the rebate claim’s processing status when it isn’t completed. |