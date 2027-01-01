---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cfe832e8968d2499fd55e9ee5c59ae19fc232c21e54195e246c32e0feb29097
title: Archive a Partner Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_prm_archive_partner_channel_in_sf.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_prm_archive_partner_channel_in_sf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f0225aeee7df1250712ac252bfdebbe9af55890f68c0a059344f5231939a07e
description: When you’re finished with a partner channel, you can archive it to remove the feed, members, and shared files from the workspace.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Archive a Partner Channel

When you’re finished with a partner channel, you can archive it to remove the feed, members, and shared files from the workspace.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25424e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25424e58 ">To archive channels:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25424e58 ">Read, create, edit, and delete in Swarm</td>
          </tr>
        </tbody>
      </table>

1. Go to the Partner Account record page where you want to edit a channel.
2. Find your channel in the list under **Related List** | **Partner Account Channels**, and then click **Archive** in its action menu.
3. To save your changes, select **Archive**.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_warning.png)
    
    Warning Archiving a channel removes all external partners, along with any files and attachments they shared.

#### See Also

- [Engage Partners in Real Time in Partner Channels](https://help.salesforce.com/s/articleView?id=slack.slack_apps_prm_use_partner_channels.htm&release=264.0.0&type=5 "Share CRM data, cultivate leads, and manage partner opportunities in partner channels. You can create channels from either Salesforce or Slack.")
- [Edit a Partner Channel](https://help.salesforce.com/s/articleView?id=slack.slack_apps_prm_edit_partner_channel_in_sf.htm&release=264.0.0&type=5 "In Salesforce, update details for partner channels, such as topic, description, or memberships, for PRM for Slack.")