---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a809cc33fd30e5a2f6a775ccbb99c5e13d84fccb1f59f2c05d7b1d08eaa76855
title: Assign PRM for Slack Permissions to Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_prm_assign_partner_permissions_in_sf.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_prm_assign_partner_permissions_in_sf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df1aa65721d5edd6330f3a9fdd7b5c44760c70e94fbb18a0990aba338ba1fb5b
description: Assign partners the permission sets needed to connect their partner experience to PRM for Slack. Permission sets for partners depend on which license they’re running.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Assign PRM for Slack Permissions to Partners

Assign partners the permission sets needed to connect their partner experience to PRM for Slack. Permission sets for partners depend on which license they’re running.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14896e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14896e58 ">To assign permissions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14896e58 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>
          </tr>
        </tbody>
      </table>

Work with partner account managers to determine which license and corresponding permission set to assign to partner users. You can assign permissions through Initial Slack Setup, through the **Profiles** menu, or you can follow a few steps.

1. From Setup, in the Quick Find box, enter Permission, and then select **Permission Sets**.
2. Select the **PRM for Slack Partner app User** permission set corresponding to your partner’s license.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)
    
    Note Portal access is controlled with permission sets, so this permission set or the partner's profile must be added to the portal.
3. Click **Manage Assignments**.
4. Click **Add Assignments**.
5. Select the partners you want to assign to this permission set.
6. Click **Assign**.

#### See Also

- [Assign PRM for Slack Permissions to Partner Account Managers](https://help.salesforce.com/s/articleView?id=slack.slack_apps_prm_assign_pam_perms_in_sf.htm&release=264.0.0&type=5 "Assign the permissions needed for partner account managers (PAMs) to connect their Salesforce account to Slack. You can select the default permission set or customize your own.")
- [Add Members to Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.networks_customize_members.htm&type=5&language=en_US)