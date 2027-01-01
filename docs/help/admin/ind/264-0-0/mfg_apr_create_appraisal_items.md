---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 230e61111d370c7feadf767886273a92a237b955e400e845c79abcca75499ae4
title: Create Appraisal Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_apr_create_appraisal_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_apr_create_appraisal_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55fc8a430c035021b8d4727ba7e86990aa50c6f3f9a9fca5ef3b1ff5f85e4c2e
description: Create appraisal item records to store specific asset details, such as make, model, and usage history, for an appraisal.
products:
  - Manufacturing
release: "264"
---
# Create Appraisal Items

Create appraisal item records to store specific asset details, such as make, model, and usage history, for an appraisal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d38199e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38199e75 ">To create Appraisal Item records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38199e75 ">Manage Appraisals and Valuations</td>

          </tr>
        </tbody>
      </table>

1. Open the Appraisal record you want to add items to.
2. Click the **Related** tab.
3. On the **Appraisal Items** related list, click **New**.
4. Specify these details to create an appraisal item record
    
    - Verify the **Type** is set to **Asset** (default).
    - Enter the asset details, including **Make Name**, **Model Name**, **Model Year**, **Condition Type** and **Ownership Type**.
    - Enter the **Usage Hours** to help determine the current valuation.
5. Save your changes.