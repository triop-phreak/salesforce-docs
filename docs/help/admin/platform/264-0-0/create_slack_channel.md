---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd2c0e34f53af03c121a89e4721a4fab3eda3f5a32fdd643c2e99d6e944128a6
title: Create Slack Channel Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/create_slack_channel.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.create_slack_channel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edce751f419f7764f90adb0df4a94397df076dedf4c63dd5fd007ff813e6fff6
description: Creates a Slack channel. Channels in Slack can be either public or private.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create Slack Channel Action

Creates a Slack channel. Channels in Slack can be either public or private.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the New Action window, select **Slack**, and then select **Create Slack Channel**.

## Usage

To use this action, first [connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack), and set the Create a channel [Workflow Builder step](https://slack.com/help/articles/16749280664595-Slack-administration--Manage-access-to-Workflow-Builder-connectors#set-specific-access) in Slack to Everyone.

## Set Slack Channel Details

 
| Input Parameter | Description |
| --- | --- |
| Slack Channel Name | The name for the Slack channel you're creating. |
| Slack Workspace ID | [Workspace ID](https://slack.com/help/articles/221769328) for the associated Slack workpsace. |
| Is Private | Boolean value to determine whether the channel is private. For more information on channel privacy, see [What is a channel?](https://slack.com/help/articles/360017938993-What-is-a-channel#public-vsu46-private-channels) in the Slack Help Center. |
| Slack Channel Manager ID(s) | Slack user ID to assign the [Channel Manager role](https://slack.com/help/articles/8328303095443). Find Slack user IDs using the [Look Up a Slack User](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_look_up_slack_user.htm&language=en_US&type=5) action or open a user profile and click **Copy member ID**. To assign multiple Channel Managers, store the user IDs in an array, then use that variable as the Channel Manager input value. |

## Store Output Values

 
| OUTPUT Parameter | Description |
| --- | --- |
| Slack Channel ID | Unique ID for the created channel. |
| Channel URL | Slack Channel URL of the created channel. |

#### See Also

- [_Slack Help Center_: Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack)
- [_Slack Help Center_: Create a channel](https://slack.com/help/articles/201402297-Create-a-channel)