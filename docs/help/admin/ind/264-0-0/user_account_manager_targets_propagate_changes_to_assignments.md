---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f4e8c56c58e9431e45cb9364b1e027b24cd07bcaa76b73f849b8f33f085ccbb
title: Propagate Account Manager Target Changes to Assignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/user_account_manager_targets_propagate_changes_to_assignments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_propagate_changes_to_assignments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f509987828b8b1b1813aab67fe8dfd9af754d06070f4e84c439671607c5af74
description: When you change the value of an account manager target, the assignment values aren’t automatically updated to reflect these changes. You must propagate the target values manually.
products:
  - Manufacturing
release: "264"
---
# Propagate Account Manager Target Changes to Assignments

When you change the value of an account manager target, the assignment values aren’t automatically updated to reflect these changes. You must propagate the target values manually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26100e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26100e66 ">To modify account manager targets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26100e66 ">Read, Edit permissions on Account Manager Target</td>

          </tr>
        </tbody>
      </table>

1. In the record of the account manager target that changed, go to the Assignments tab.
2. Click **Propagate to Assignments**.
    
    ![Propagate the changes to assignments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_amt_propagate_to_assignments.png)

You receive an in-app notification when the assignment values are updated. The team members whose assignments values are updated also receive an in-app notification that their target values changed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note The assignment values of only your immediate team members are updated.