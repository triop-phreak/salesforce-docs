---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd162fcfbaa1487e8ea52563fe9fb645c160ab7af117dd0e892c132f02482bea
title: Assign PRM for Slack Permissions to Partner Account Managers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_prm_assign_pam_perms_in_sf.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_prm_assign_pam_perms_in_sf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e163d9ef6d1f3b4fadd55d4da980dfa724ce0a98574acba5c29f777370bdda4
description: Assign the permissions needed for partner account managers (PAMs) to connect their Salesforce account to Slack. You can select the default permission set or customize your own.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Assign PRM for Slack Permissions to Partner Account Managers

Assign the permissions needed for partner account managers (PAMs) to connect their Salesforce account to Slack. You can select the default permission set or customize your own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience with Slack Apps in Salesforce Enabled</p>
              <p>Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Slack Apps in
                Salesforce Enabled</p>
              <p style="margin-bottom:0;">Available in: Slack Enterprise Grid</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21761e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21761e58 ">To assign permissions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21761e58 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>
          </tr>
        </tbody>
      </table>

You can assign permissions in Initial Slack Setup, through the **Profiles** menu, or you can follow a few steps.

1. From Setup, in the Quick Find box, enter Permission, and then select **Permission Sets**.
2. Select the **PRM for Slack app Salesforce User** permission set.
3. Click **Manage Assignments**.
4. Click **Add Assignments**.
5. Select all users you want to assign this permission set.
6. Click **Assign**.

#### See Also

- [Assign PRM for Slack Permissions to Partners](https://help.salesforce.com/s/articleView?id=slack.slack_apps_prm_assign_partner_permissions_in_sf.htm&release=264.0.0&type=5 "Assign partners the permission sets needed to connect their partner experience to PRM for Slack. Permission sets for partners depend on which license they’re running.")