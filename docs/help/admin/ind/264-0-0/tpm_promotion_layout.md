---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5104a95d6ce1e1e01f0d92159ca3cf1c0e0d0e533467cb9d88f173ced3c5854
title: Update Promotion Template Page Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_promotion_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_promotion_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbb2bd74c76af37247d574f20e47ae152f9108a9a89a1299e02ef84033558bfb
description: Add accrual fields and a related list to the Promotion Template page layout to enable accruals and promotion closure configuration.
products:
  - Consumer Goods
release: "264"
---
# Update Promotion Template Page Layout

Add accrual fields and a related list to the Promotion Template page layout to enable accruals and promotion closure configuration.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111913e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111913e66 ">To update promotion template page layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111913e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager, find and select **Promotion Template**.
2. Click **Page Layouts**.
3. Click **Edit Promotion Template Layout**.
4. Create an Accrual Settings section.
5. Drag these fields listed on to the **Accrual Settings** section.
    
    - Enable Accruals
    - Enable Promotion Closure
    - Phases Eligible
    - Accrual Review Phases
    - Auto-Close Offset (Months)
6. Go to the Related Lists, and drag **Promotion Template KPI Definitions** to the page layout.
7. Configure the columns for the list. We suggest you add these columns.
    
    - Promotion Template KPI Definition Name
    - KPI Definition
    - Usage
    - KPI Definition Storage Options Measure
8. Save your changes.