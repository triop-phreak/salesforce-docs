---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57b851c6940b86cd792fb669da977f66e9569245548e36a96e019b277e12a02c
title: Choose Team Member Hierarchy for Account Manager Targets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_account_manager_targets_heirarchy_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_account_manager_targets_heirarchy_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3d35665101fa23989e2b84b44afff81adff570ea60da5454354f082b67c5752
description: Select the team member hierarchy for account manager targets. The selected hierarchy determines the users that account manager can assign targets to.
products:
  - Manufacturing
release: "264"
---
# Choose Team Member Hierarchy for Account Manager Targets

Select the team member hierarchy for account manager targets. The selected hierarchy determines the users that account manager can assign targets to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22394e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22394e66 ">To modify team member hierarchy type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22394e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Account Manager Targets, and then select **Account Manager Targets**.
2. In the Team Member Hierarchy section, select a team member hierarchy type.
    
    | Option | Description |
    | --- | --- |
    | Manager Hierarchy | Use the Manager field on user records to determine the team member hierarchy for account manager targets. This hierarchy functions solely based on the manager specified in each user's profile and does not use the organization's role hierarchy or any field within the account manager target entity itself. |
    | Forecasts Hierarchy | Use the forecast hierarchy to determine the team member hierarchy for account manager targets. This hierarchy is defined in the Forecasts Hierarchy page in Setup. |
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_warning.png)
    
    Warning If you change the team member hierarchy type, all existing targets are made read-only.
    
    ![Assign team hierarchy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_amt_team_hierarchy.png)

#### See Also

- [Controlling Access Using Hierarchies](https://help.salesforce.com/s/articleView?id=platform.security_controlling_access_using_hierarchies.htm&type=5&language=en_US)
- [Set Up Your Forecast Hierarchy](https://help.salesforce.com/s/articleView?id=sales.forecasts3_setting_up_your_forecasts_hierarchy.htm&type=5&language=en_US)
- [Assign an Account Manager Target](https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_assign.htm&release=264.0.0&type=5 "You can assign an account manager target to your immediate team members. Your team members are derived based on the hierarchy type selected by your admin. If Manager Hierarchy is selected, your direct reports are identified by the Manager field on their individual User records.")