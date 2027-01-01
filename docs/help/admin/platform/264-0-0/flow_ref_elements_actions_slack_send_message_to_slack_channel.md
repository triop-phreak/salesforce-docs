---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10e86bb59b29752eacc765a89da08173b55f7db87350b95ca9e82c982fb5088c
title: Send Message to a Slack Channel Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_slack_send_message_to_slack_channel.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_send_message_to_slack_channel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2f813899ec69e2c2edb16f54d271587f000feb2814f6188463a8b984902f999
description: Sends a configured message to a specific Slack channel.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send Message to a Slack Channel Action

Sends a configured message to a specific Slack channel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the New Action window, select **Slack**, and then select **Send Message to a Slack Channel**.

## Usage

To use this action, first [connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack), and set the Send a message to a Salesforce channel [Workflow Builder step](https://slack.com/help/articles/16749280664595-Slack-administration--Manage-access-to-Workflow-Builder-connectors#set-specific-access) in Slack to Everyone.

## Set Slack Channel Details

 
| Input Parameter | Description |
| --- | --- |
| Slack Channel ID | Channel identifier from a previous Flow step or copied from Slack. Find a channel ID in Slack using a [channel list export](https://slack.com/help/articles/360047512554-Use-channel-management-tools#export-a-list-of-channels), or get it directly from the channel by clicking the channel header and copying the channel ID at the bottom of the page. You can’t send messages to private channels or [Slack Connect channels](https://slack.com/help/articles/115004151203-Slack-Connect-guide--Work-with-external-organizations). |
| Message Text | Plain and formatted text. |

## Store Output Values

 
| Input Parameter | Description |
| --- | --- |
| Message URL | Unique link to the Slack message that was sent. |
| Message Timestamp | Date and time of the delivered message. |

#### See Also

- [_Slack Help Center_: Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack)
- [_Slack Help Center_: Guide to Slack Workflow Builder](https://slack.com/help/articles/360035692513-Guide-to-Slack-Workflow-Builder)