---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5ca04780c2588cbeba194a557b32f07bc6f9bee33b1e477da952923d103692e
title: Deactivate a Feed Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_app_sales_deactivate_feed_channels.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_deactivate_feed_channels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75977aa15e38fb99bc8b6bb364578f41e2c1c0bde57123070d7ab3662fd21a48
description: "Sales Cloud for Slack comes with two preconfigured feed channels, Deals-to-Watch and Deals-Won, which you can activate to keep you up to date on important progress and deal closings. To deactivate these channels, you have two options: deactivate the flow sending notifications to these channels or archive the channel completely."
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Deactivate a Feed Channel

Sales Cloud for Slack comes with two preconfigured feed channels, Deals-to-Watch and Deals-Won, which you can activate to keep you up to date on important progress and deal closings. To deactivate these channels, you have two options: deactivate the flow sending notifications to these channels or archive the channel completely.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions
              </p>
              <p style="margin-bottom:0;">Available in: Slack (where approved by a workspace admin)</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11829e51">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11829e51 ">To modify feed channels:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11829e51 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

When you or another admin activates the feed channel, you clone and activate the template flow we provide, saved with a new name. To help you find the flow, here are the names of the template flows that are cloned.

- Deals-Won: Send Slack Notifications for Deals Won
- Deals-to-Watch: Send Slack Notifications for Deals to Watch

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. In Flow Builder, open the flow that you want to deactivate, and then click **Deactivate**.
3. In the App Launcher, go to Broadcast Topics.
4. Open the broadcast topic record you want to archive, Deals-Won or Deals-to-Watch.
5. Go to the Related tab.
6. Delete any Broadcast Topic Collaboration Room records in that related list.
7. Delete any Broadcast Topic User Roles records in that related list.
8. To delete the Broadcast Topic record, click **Delete**.
9. In Slack, go to the channel you want to archive, Deals-Won or Deals-to-Watch.
10. To see channel settings, click the down arrow next to the channel title, and then select **Settings**.