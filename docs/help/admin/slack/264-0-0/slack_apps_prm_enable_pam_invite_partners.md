---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c599e891091d469c7a7b5af9bb7208853f971072ee5ff08dd13e987a263f544e
title: Enable Partner Account Managers to Invite Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_prm_enable_pam_invite_partners.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_prm_enable_pam_invite_partners.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df7ff27286ea402dc6931228b14b55f58b75e822f14c22ead9efcb72aa87491d
description: Connect your partner account managers (PAMs) with partners in partner channels. To let PAMs invite partners to channels in PRM for Slack, assign the required permissions in Slack Connect. To manage permissions in Slack, coordinate with your Slack Enterprise Grid admin.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Enable Partner Account Managers to Invite Partners

Connect your partner account managers (PAMs) with partners in partner channels. To let PAMs invite partners to channels in PRM for Slack, assign the required permissions in Slack Connect. To manage permissions in Slack, coordinate with your Slack Enterprise Grid admin.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21214e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21214e58 ">Manage channels with Slack Connect:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21214e58 ">Org
              Owner
              and
              Org Admin</td>
          </tr>
        </tbody>
      </table>

1. Go to **Slack Connect** | **Settings** | **Permissions** | **Channels**.
2. Select **Edit**.
3. Under With permission to post, invite, and more, select **Everyone, except guests (default)**.
4. Save your changes.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_tip.png)
    
    Tip Ensure that the workspace where you’re using PRM for Slack is configured in Enterprise Grid to allow partners to accept invitations from PRM for Slack.
5. Go to **Slack Connect** | **Settings** | **Requests** | **Require approval for channel invitations**.
6. Click **Edit**.
7. Select **Never require approval**.
8. Save your settings.

#### See Also

- [Approve App Installation](https://help.salesforce.com/s/articleView?id=slack.slack_apps_prm_approve_app_install.htm&release=264.0.0&type=5 "To start using PRM for Slack, approve the app for installation in your Slack workspace.")