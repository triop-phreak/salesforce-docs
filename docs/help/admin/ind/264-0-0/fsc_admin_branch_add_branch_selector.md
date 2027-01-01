---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b5b4b52c17347c626ba2fc33cec2cfb6e128bfa6daa9cea1cdabdd71f7beb77
title: Add the Branch Selector Component to Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_branch_add_branch_selector.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_branch_add_branch_selector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f88bf8fc2bb9dc8992b3a81b72e8ab260a7168cc98bd2e33c9ced287af2ccc77
description: Place the Branch Selector utility bar component in your Salesforce app to let bankers choose their current branch while working. Give users the flexibility to search for and add new branches or remove branches that are no longer relevant to them.
products:
  - Financial Services
release: "264"
---
# Add the Branch Selector Component to Apps

Place the Branch Selector utility bar component in your Salesforce app to let bankers choose their current branch while working. Give users the flexibility to search for and add new branches or remove branches that are no longer relevant to them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177257e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177257e69 ">To use Branch Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177257e69 ">
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note You can add Utility Bar components to apps whose App Type is Lightning, but not to Lightning (Managed) apps.

1. From Setup, enter App Manager in Quick Find. Then select **App Manager**.
2. Edit an existing Lightning app or click **New Lightning App**.
3. In the left-hand menu, click **Utility Items (Desktop Only)**.
4. Click **Add Utility Item** and select **Branch Selector**.
    
    ![Add the Branch Selector component to the app utility bar](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/branch_management/fsc_branch_add_selector.png)
5. (Optional) Edit the Utility Item Properties.
6. Select to allow users to search for and assign themselves to active branches.
    
    Users can search for all active branches. When a user adds themselves to a branch where they don’t have an active Branch Unit Business Member record, one is automatically created for them and set to active.
7. Click **Save**.