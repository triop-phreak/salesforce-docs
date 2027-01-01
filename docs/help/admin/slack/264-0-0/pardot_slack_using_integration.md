---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a1688abfd1072f0f0e10d2a8838d7c090375e0a1381bbaea52eaea2c9a7695e
title: Slack Integration Completion Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/pardot_slack_using_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.pardot_slack_using_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4518a6f28c54858f2694616eb85832ce2073b763056a737afe686eac76a9b3b5
description: After the connector is verified, the completion action to notify a Slack channel is available for Account Engagement marketing assets. You can add the completion action to forms, form handlers, file downloads, custom redirects, and page actions. It’s also available for classic and enhanced emails. After a user adds the Slack completion action to an asset, you can see the details on the Usage tab for the Slack connector.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Slack Integration Completion Action

After the connector is verified, the completion action to notify a Slack channel is available for Account Engagement marketing assets. You can add the completion action to forms, form handlers, file downloads, custom redirects, and page actions. It’s also available for classic and enhanced emails. After a user adds the Slack completion action to an asset, you can see the details on the Usage tab for the Slack connector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Account Engagement Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Slack (where approved by a workspace admin)</td></tr></tbody></table>

When marketing users set up the completion action, they select which Slack channel to notify. They also have the option to include a custom message with the notification, personalize it with merge fields, and [formatted for Slack with markdown](https://api.slack.com/reference/surfaces/formatting).

In addition to the custom message, the notification includes this prospect information.

- Name
- Job Title
- Company
- Email
- Phone

If data isn’t available for a field, it appears blank in the Slack message. Each custom message can have up to 3,000 characters, including the field values automatically populated with Account Engagement data. Messages that are longer than 3,000 characters don’t render in Slack.

In Account Engagement settings, the Slack connector page’s usage tab lists the assets that have the completion action added. To delete or replace the workspace associated with your Slack connector, first remove the completion actions from all the assets list on the usage tab.