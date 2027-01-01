---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f495723a76084e59f99a5cefade9c02e8ac988cbfbfcaa54f7aadf8d9c92c82f
title: Assign an Account Manager Target
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/user_account_manager_targets_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32de8c0bc4d0585d39651c530d24274637b50f60a26a27ffec13d973863de58d
description: You can assign an account manager target to your immediate team members. Your team members are derived based on the hierarchy type selected by your admin. If Manager Hierarchy is selected, your direct reports are identified by the Manager field on their individual User records.
products:
  - Manufacturing
release: "264"
---
# Assign an Account Manager Target

You can assign an account manager target to your immediate team members. Your team members are derived based on the hierarchy type selected by your admin. If Manager Hierarchy is selected, your direct reports are identified by the Manager field on their individual User records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91741e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91741e66 ">To modify account manager targets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91741e66 ">Read, Edit permissions on Account Manager Target</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Account Manager Targets**.
2. Open the record of the account manager target that you want to assign.
3. On the Assignments tab of the record, click **Assign Targets**.
    
    The list of your team members appears in the Team Assignments section of the Assignments tab.
4. Enter either a percentage of the overall target value or a target value for assigning to a team member.
    
    When you enter either the target percentage or the target value, the other field is populated automatically. For example, let’s assume that the value of the target you’re assigning is 2000000. You assign 50 percent of this target to a team member. The Target Value field of this team member’s assignment is automatically populated as 1000000.
    
    ![create assignments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_amt_assign_targets.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note The sum of the target assignment values need not be equal to the overall target value. It can be less than or more than the overall target value.
5. Save your work.
    
    If you choose not to assign a target to a team member, the Target Percentage and the Target Value fields are blank for that team member. You can’t perform any actions on that team member’s assignment row.
    
    The team members who have been assigned targets receive an in-app notification in their Salesforce org. They can view the assignments in the account manager target home page.

You can edit the assignment values by clicking **Edit Assignment** on the Assignment tab.

#### See Also

- [Distribute Account Manager Targets](https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_distribute.htm&release=264.0.0&type=5 "You can distribute target assignments by accounts and products. You can also distribute an overall target by time period, or a target assignment for a product or an account by time period.")
- [Choose Team Member Hierarchy for Account Manager Targets](https://help.salesforce.com/s/articleView?id=ind.admin_account_manager_targets_heirarchy_type.htm&release=264.0.0&type=5 "Select the team member hierarchy for account manager targets. The selected hierarchy determines the users that account manager can assign targets to.")