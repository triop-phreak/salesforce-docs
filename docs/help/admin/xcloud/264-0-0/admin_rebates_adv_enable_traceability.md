---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09f7bb79d09bcb7ec6fbc4bb27a7684179ce60edf5a067abda835bb58840584e
title: Enable Traceability with Data Cloud Related Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_enable_traceability.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_enable_traceability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98205b0410b3f33995efd3c6f48ed68bcd1964993b8bcc0fbecbb344a7fcede1
description: To view which specific output records contributed to generated Accrual Source or Payout Source records, configure Data Cloud Related List enrichments on their respective record pages.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Enable Traceability with Data Cloud Related Lists

To view which specific output records contributed to generated Accrual Source or Payout Source records, configure Data Cloud Related List enrichments on their respective record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10589e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10589e63 ">To enable traceability for Accrual and Payout Sources:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10589e63 ">Rebate and Accrual Management Advanced Admin and Data Cloud Admin permission
              sets</td>

          </tr>
        </tbody>
      </table>

1. From **Setup**, open **Object Manager** and select Program Rebate Type Accrual Source or Program Rebate Type Payout Source.
2. Select **Data Cloud Related Lists**.
3. Map the related list using RbtPgmRbtTypAccrualSrcTrxn (for accruals) or RbtPgmRbtTypPayoutSrcTrxn (for payouts).
4. Add the Data Cloud Related List component to the Lightning Record Page layout for managers to inspect contributing line items.