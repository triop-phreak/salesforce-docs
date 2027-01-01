---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 298039f283e0e4088876b496ae057131e50a74274ee261eae7412809ceaea791
title: Verify Required Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/supplier_engagement_verify_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_verify_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14c187b00e090d419e8646077717f1a286477936f77a77a6bdf256a71da492cb
description: Verify the required licenses so that your org has the entitlements Supplier Engagement depends on before you assign access or turn on features.
products:
  - Net Zero
  - Manufacturing
  - Automotive
  - Consumer Goods
release: "264"
---
# Verify Required Licenses

Verify the required licenses so that your org has the entitlements Supplier Engagement depends on before you assign access or turn on features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Supplier Management AddOn license and the External Supplier Management AddOn license, included with Net Zero Cloud and the Manufacturing, Automotive, and Consumer Goods Cloud SKUs (and other industry Cloud SKUs). See <a href="https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required licenses and permissions for Supplier Engagement, and learn how to assign them.">required licenses and permissions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d606e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d606e67 ">To view and verify licenses</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d606e67 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. Confirm your org is on the Summer '26 release or later.
2. From **Setup**, in the **Quick Find** box, enter Company Information, and then select **Company Information**.
3. In the licenses related lists, confirm your org has both the Supplier Management AddOn license and the External Supplier Management AddOn license.
    
    These two licenses are bundled together into Net Zero Cloud and the Manufacturing, Automotive, and Consumer Goods Cloud SKUs (and other industry Cloud SKUs) — Supplier Engagement doesn't have its own standalone SKU, so don't look for one, and don't mistake other Supply Chain product SKUs (such as Regrello) for license entitlement to this feature.
4. If either license is missing, contact your Salesforce account executive.

Your org is ready for the next step when both required licenses appear in Company Information.