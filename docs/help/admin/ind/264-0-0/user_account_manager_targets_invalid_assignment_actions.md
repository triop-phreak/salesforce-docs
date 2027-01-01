---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 956fd962037cb0f54fb34fc1606c956cb8faf168e56f24c9e96886aff2bb2fc7
title: Manage Invalid Account Manager Target Assignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/user_account_manager_targets_invalid_assignment_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_invalid_assignment_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95691a3df7bda225d368ec39171227d2662ef7d34ad1fc54dce650a0327d2230
description: Targets can become invalid for various reasons including a team member leaving the organization, updates to the Manager field on a team member's user record (when using Manager Hierarchy), and a new team member with existing targets. Changes in the configuration of the team member hierarchy can also invalidate target assignments. Manage an invalid assignment by reassigning it to another member, moving it to the parent target, changing the assignment’s owner, or deleting it.
products:
  - Manufacturing
release: "264"
---
# Manage Invalid Account Manager Target Assignments

Targets can become invalid for various reasons including a team member leaving the organization, updates to the Manager field on a team member's user record (when using Manager Hierarchy), and a new team member with existing targets. Changes in the configuration of the team member hierarchy can also invalidate target assignments. Manage an invalid assignment by reassigning it to another member, moving it to the parent target, changing the assignment’s owner, or deleting it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9905e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9905e66 ">To modify account manager targets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9905e66 ">Read, Edit permissions on Account Manager Target</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9905e66 ">To change ownership of account manager target records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9905e66 ">Read, Edit, and Modify All Records permissions on Account Manager
              Target</td>

          </tr>
        </tbody>
      </table>

Invalid target assignments are shown in the Invalid Team Assignments section of the Assignments tab in the target’s record. You can view a target in the Invalid Team Assignments section only if you’re the owner of that target. Note that only the owner of an Account Manager Target record can edit its Target Value; managers or other users higher in the organizational hierarchy cannot edit the Target Value of a record they do not own.

1. On an account manager target’s record, go to the Assignments tab.
2. In the Invalid Team Assignments section, for an invalid assignment, click ![Quick Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/quick_action.png).
    
    ![Manage invalid assignments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_amt_invalid_assignments.png)
3. Perform an action.
    
    | Option | Description |
    | --- | --- |
    | Reassign to Team Member | To assign the invalid assignment to another team member, click **Reassign to Team Member**. Enter the team member’s name and save the changes. You can reassign an invalid assignment only to team members who don’t have an existing assignment. A team member can have only one assignment for an account manager target. |
    | Move to Team Assignment | To move the invalid assignment to the Team Assignments section of the account manager target, click **Move to Team Assignments**. You can move the invalid assignment of a team member only if that team member doesn’t have an existing assignment. In addition, the measure and fiscal year of the invalid assignment must match the measure and fiscal year of the account manager target. |
    | Change Owner | To change the owner of the invalid assignment, click **Change Owner**. Enter the user’s name and save the changes. You can change the ownership only to those users who are in your organizational hierarchy. |
    | Delete Assignment | To delete the invalid assignment, click **Delete Assignment**. |
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_warning.png)
    
    Warning Deleting the assignment also deletes the child targets in the target’s hierarchy.