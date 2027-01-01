---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 301b6c4a6e9ab4bc01230b2258ea7020cd9ff10d4ce86004363d807daf37858b
title: Enable PRM for Slack in Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_prm_enable_prm_in_workspace.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_prm_enable_prm_in_workspace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbfba544b1b4115eefbd59efafae753dd7aa86e25f6f8d017a47e18d80687a39
description: Enable the PRM for Slack app in Enterprise Grid settings. Ensure that partner workspaces are enabled to accept Slack Connect invitations.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Enable PRM for Slack in Slack

Enable the PRM for Slack app in Enterprise Grid settings. Ensure that partner workspaces are enabled to accept Slack Connect invitations.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6880e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6880e58 ">Manage channels with Slack Connect: </td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6880e58 ">Org
              Owner</td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_important.png)

Important Only the Salesforce orgs that you completed the Slack app setup for can connect to the PRM for Slack app. You must approve PRM for Slack before it can be installed. Adjust the workspace settings to approve the installation of PRM for Slack.

1. In Slack Enterprise Grid, go to **Slack Connect** | **Settings** | **Enable for channels in which workspaces** for Slack Connect and select **Edit**.
2. Select the workspace where you want to enable Slack Connect.
3. Save your changes.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_tip.png)
    
    Tip If the partner you’re collaborating with plans to use a free workspace, ensure that you’ve enabled the PRM for Slack app to connect with free workspaces.
4. Go to **Slack Connect** | **Settings** | **Security** | **Use Slack Connect with free teams** and select **Enable**.

#### See Also

- [Approve App Installation](https://help.salesforce.com/s/articleView?id=slack.slack_apps_prm_approve_app_install.htm&release=264.0.0&type=5 "To start using PRM for Slack, approve the app for installation in your Slack workspace.")
- [Slack App Directory](https://slack.com/apps/A04HWE26PGT-prm-for-slack)