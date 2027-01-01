---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc4a6dc2aa29921a56a7a4d1845075f0f28dc9e31ee44dda2e6226b628061cc7
title: Review USEEIO Scope 3 Category Matches
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_review_useeio_scope3_category_matches.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_review_useeio_scope3_category_matches.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1035ac7b3ce27e217fc1ed3973e5763070a075cca15ecfa9ddd7ec64a3bfc5e
description: Set up the United States Environmentally-Extended Input-Output (USEEIO) emissions factor scope 3 dataset.
products:
  - Net Zero
release: "264"
---
# Review USEEIO Scope 3 Category Matches

Set up the United States Environmentally-Extended Input-Output (USEEIO) emissions factor scope 3 dataset.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36591e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36591e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36591e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

You can load your own procurement emissions factor sets to use with or without the inbuilt USEEIO dataset.

1. In Scope 3 Hub, click **Setup Assistant**.
2. To navigate to the Manage Procurement Emissions Factor Set page, under Step 1 Prepare Procurement Emissions Factor Sets Data, in the substep Review USEEIO scope 3 category matches, click **Manage Datasets**.
3. To create a procurement emissions factor set record, click **New**.
4. Enter a name, the emissions factor update year, and a currency code.
    
    Note the dataset name and Salesforce ID for loading related data to the dataset later.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note You can find the Salesforce ID in the dataset. Copy the ID from your browser address bar. The ID is the 18-character alpha-numeric value after `/lightning/o/PcmtEmssnFctrSet/`.
5. On the Load and Manage Procurement Emissions Factor Set page, for the emissions factor scope 3 dataset, from the actions menu, select **Match Categories**.
6. Review the current matches, make any needed changes, and then save your updates.
7. To edit the record, use the actions menu, and then select **Edit**.
8. To indicate that the dataset is ready for use, select **Complete**.
9. Save your changes.