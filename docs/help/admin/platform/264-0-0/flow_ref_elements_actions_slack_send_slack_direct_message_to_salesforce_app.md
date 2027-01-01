---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0161acc7597ee22003d560a0206cbc257dba41535f720b521d90b084cd720b96
title: Send Slack Direct Message to Salesforce App Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_slack_send_slack_direct_message_to_salesforce_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_send_slack_direct_message_to_salesforce_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17d033d5dcf573ddb52b5617ea7b3673a015b5a0784bf3d9e7a07190c6010ccf
description: Sends a configured message to a user's Salesforce app within Slack.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send Slack Direct Message to Salesforce App Action

Sends a configured message to a user's Salesforce app within Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the New Action window, select **Slack**, and then select **Send Slack Direct Message to Salesforce App**.

## Usage

To use this action, first [connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack), and set the Send a message to a person [Workflow Builder step](https://slack.com/help/articles/16749280664595-Slack-administration--Manage-access-to-Workflow-Builder-connectors#set-specific-access) in Slack to Everyone. You can’t send multiple messages at the same time, but you can loop multiple messages.

## Set Slack Channel Details

 
| Input Parameter | Description |
| --- | --- |
| Slack User ID | The Slack user ID to send a message to. Find the ID using [Look Up a Slack User Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_look_up_slack_user.htm&release=264.0.0&type=5 "Identifies a Salesforce user's Slack ID.") or open the user profile and select Copy member ID. |
| Message Text | Plain and formatted text. |

## Store Output Values

 
| Input Parameter | Description |
| --- | --- |
| Message URL | Unique link to the Slack message that was sent |
| Message Timestamp | Date and time of the delivered message |

#### See Also

- [_Slack Help Center_: Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack)