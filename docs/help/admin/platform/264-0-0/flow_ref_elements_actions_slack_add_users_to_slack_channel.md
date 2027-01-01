---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 721ef1f09a0973d55cba12379360137315750b04b30277359254184a70bdfe29
title: Add Users to a Slack Channel Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_slack_add_users_to_slack_channel.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_add_users_to_slack_channel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25d86f1e9c1c56f8c56d0eb9705b2fb7a484d9ecab527f6e57694a0b7531c2eb
description: Adds users to a channel in Slack.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Add Users to a Slack Channel Action

Adds users to a channel in Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the New Action window, select **Slack**, and then select **Add Users to a Slack Channel**.

## Usage

To use this action, first [connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack), and set the Add people to a channel [Workflow Builder step](https://slack.com/help/articles/16749280664595-Slack-administration--Manage-access-to-Workflow-Builder-connectors#set-specific-access) in Slack to Everyone.

## Set Slack Channel Details

 
| Input Parameter | Description |
| --- | --- |
| Slack Channel ID | Channel identifier from a previous Flow step or copied from Slack. Find a channel ID in Slack using a [channel list export](https://slack.com/help/articles/360047512554-Use-channel-management-tools#export-a-list-of-channels), or get it directly from the channel by clicking the channel header and copying the channel ID at the bottom of the page. You can’t send messages to private channels or [Slack Connect channels](https://slack.com/help/articles/115004151203-Slack-Connect-guide--Work-with-external-organizations). |
| Slack User IDs | Collection of Slack user IDs to add. Find Slack user IDs using the [Look Up a Slack User Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_look_up_slack_user.htm&release=264.0.0&type=5 "Identifies a Salesforce user's Slack ID.") action or open a user profile and click Copy member ID. |

## Store Output Values

 
| Input Parameter | Description |
| --- | --- |
| Added Users | List of users added to the Slack channel. |

#### See Also

- [_Slack Help Center_: Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack)
- [_Slack Help Center_: What is a channel?](https://slack.com/help/articles/360017938993-What-is-a-channel)