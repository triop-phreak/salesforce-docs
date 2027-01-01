---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9ec653e9994bb1211801647b9a99d96cb286abe7fd214014ef1cfb8cf6fca2f
title: Update Tactic Template Page Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_tactic_template_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_tactic_template_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 097757ba3651d8d1482168021558f8ccd124b4a7590d914b6b5b44f2fa019d8a
description: Add new accrual fields to the Tactic Template page layout to enable accrual calculation rules.
products:
  - Consumer Goods
release: "264"
---
# Update Tactic Template Page Layout

Add new accrual fields to the Tactic Template page layout to enable accrual calculation rules.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91398e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91398e66 ">To update tactic template page layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91398e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager, find and select **Tactic Template**.
2. Click **Page Layouts**.
3. Click **Edit Tactic Template Layout**.
4. Create an Accrual Settings section.
5. Drag these fields to the **Accrual Settings** section.
    
    - Enable Accruals
    - Calculation Method
    - Accrual Rule Measure
    - Accrual Input Measure
    - Accrual Rule Time Granularity
    - Accrual Output Code
    - Use accrual output for fund liability
    - Check Claim Overspend
    - Claim Overspend Threshold (in percent)
6. Save your changes.