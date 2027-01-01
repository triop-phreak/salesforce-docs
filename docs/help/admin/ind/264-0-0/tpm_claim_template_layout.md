---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d58e95ea66decf6bd43d76310ab86fbe2955261a548d7e823f254f82848cf8e
title: Update Claim Template Page Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_claim_template_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_claim_template_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f3b1960cdd271d157aabdb5ae50ada5a89906d4fe74701e3f28f1c6f9e43d4b
description: Add new accrual fields to the Claim Template page layout to enable accrual and overspend check configuration for claims.
products:
  - Consumer Goods
release: "264"
---
# Update Claim Template Page Layout

Add new accrual fields to the Claim Template page layout to enable accrual and overspend check configuration for claims.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade Promotion
                Management, Data Cloud, and CRM Analytics are enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49382e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49382e66 ">To update claim template page layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49382e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager, find and select **Claims Template**.
2. Click **Page Layouts**.
3. Click **Edit Claims Template Layout**.
4. Create an Accrual Settings section.
5. Drag these fields to the **Accrual Settings** section.
    
    - Enable Accruals
    - Check Claim Overspend
6. Save your changes.