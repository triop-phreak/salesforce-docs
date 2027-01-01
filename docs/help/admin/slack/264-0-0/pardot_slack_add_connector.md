---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a84d57e5525e43558f86d17364070ff1e50f467b86d043c11043e01fe137ef3
title: Add the Slack Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/pardot_slack_add_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.pardot_slack_add_connector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec33807422b178feb631b6ea789902eea5a5c1a365e17c881866081a54f367e5
description: To complete the Slack integration, add the Slack connector in Account Engagement settings.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Add the Slack Connector

To complete the Slack integration, add the Slack connector in Account Engagement settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Account Engagement Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Slack (where approved by a workspace admin)</td></tr></tbody></table>

1. In the Lightning app, select **Account Engagement Settings**, and then select **Connectors**.
2. Click **Add Connector**, and select **Slack**.
3. On the connector setup page, click **Add Workspace**.
4. Select the workspace that the Account Engagement app is installed in, and click **Add Workspace**.
5. On the Channels tab, click **Add Channel**.
6. In the Slack app, right-click your channel in the sidebar, and select **Copy Link**. The channel must be public and not read-only.
7. On the Channels tab in Account Engagement, paste the link for the Slack channel.
8. Verify the channel URL, and then save your work.
9. To add more channels, repeat steps 5 through 9.

After you add a verified workspace and at least one channel, the Slack connector displays as verified on the Connectors page in Account Engagement settings. As your team adds the Slack completion action to assets, the actions and associated assets show on the Usage tab for the Slack connector. You can see the asset name, designated channel, trigger, and other information.