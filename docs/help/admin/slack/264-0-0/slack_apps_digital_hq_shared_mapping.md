---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d0da7ff75a041dac00513651c46352417020fe00bc655ef79c33b945b997b54
title: Salesforce for Slack App User Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_digital_hq_shared_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_digital_hq_shared_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f88945533312ebd7a2a0b368e394ac494025a6388f5924ad751573bc928cb898
description: The Salesforce for Slack app shared user mapping enables a Slack user to authenticate to a Salesforce org one time for all Salesforce for Slack integrations. The apps must be installed in the same Salesforce org within the same Slack workspace. When a user authenticates successfully to Salesforce for Slack, the user mapping is created.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Salesforce for Slack App User Mappings

The Salesforce for Slack app shared user mapping enables a Slack user to authenticate to a Salesforce org one time for all Salesforce for Slack integrations. The apps must be installed in the same Salesforce org within the same Slack workspace. When a user authenticates successfully to Salesforce for Slack, the user mapping is created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

For example, when a Slack user authenticates to Salesforce for Slack, the user doesn’t need to authenticate to the Sales Cloud for Slack app in the same workspace.

You can view your own user mappings for your org. From your personal settings, enter Slack in the Quick Find box, and select **Slack User Mappings**.

Removing a user mapping doesn’t remove the org association from the app. You’re prompted to reconnect to the org the next time that you try to interact with the app. To remove an org association from an app, uninstall the app from Slack.