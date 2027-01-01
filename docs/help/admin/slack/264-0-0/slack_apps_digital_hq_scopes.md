---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87ee04015f91a5ec22030f0cbc34d0dfcbef72f039b7bf8bb63132919357084b
title: Permission Scopes for the Salesforce for Slack App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_digital_hq_scopes.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_digital_hq_scopes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2179b3bf8c0cf2f2d0c4d2d7e2f03cb0e7770fafe5c83918458daf27ea6d9d7
description: The Salesforce for Slack app uses a set of permission scopes to read, write, and interact with Salesforce.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Permission Scopes for the Salesforce for Slack App

The Salesforce for Slack app uses a set of permission scopes to read, write, and interact with Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Salesforce for Slack is configured using these permission scopes.

 
| Permission scope | Allows Salesforce for Slack To |
| --- | --- |
| app\_mentions:read | See a message when a user tags `@Salesforce for Slack` |
| channels:join | Join a public channel in a workspace. Users don’t have to explicitly invite the app to a channel. |
| channels:manage | Create a channel for a notification that's triggered by Salesforce |
| channels:read | See information about a channel so that it can determine how to respond |
| chat:write | Post messages in approved channels and conversations. Salesforce for Slack uses this scope to send Slack notifications from Salesforce. |
| chat:write.public | Send messages to channels that the app isn’t a member of |
| commands | Add shortcuts and slash commands that you can use. You can authenticate and connect with the Salesforce platform using the /sfhq-connect command. |
| groups:read | View information about private channels that Salesforce for Slack has been added to |
| groups:write | Manage private channels that Salesforce for Slack has been added to and create channels |
| im:read | View information about direct messages that Salesforce for Slack has been added to |
| im:write | Start a direct message with a Slack user |
| incoming-webhook | Create one-way webhooks to post messages to a specific channel |
| links:read | View URLs in a message |
| links:write | Show a preview of URLs in a message |
| mpim:read | View information about group direct messages that Salesforce for Slack has been added to |
| mpim:write | Start a group message with Slack users. The app uses this scope to send notifications from Salesforce to specific users. |
| team:read | View the name, email domain, and icon for workspaces that the app is connected to |
| users:read | View people in a workspace. Salesforce for Slack reads user emails and users to match their identity across apps that share the same user mapping. This scope is used to enable users to authenticate to Salesforce once across multiple Slack apps. |
| users:read.email | Reads user emails and users to match their identity across apps that share the same user mapping. This scope is used to enable users to authenticate to Salesforce once across multiple Slack apps. |