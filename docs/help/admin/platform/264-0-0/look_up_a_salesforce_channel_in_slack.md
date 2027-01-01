---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f7a2f3851fbad00b25a4f62f2ef618e65bf9ba2a7b1cff2d2588a480c533407
title: Look Up a Salesforce Channel in Slack Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/look_up_a_salesforce_channel_in_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.look_up_a_salesforce_channel_in_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b8a55ce14f4170b1fe7107269f7874fdaf41669e24b9b9269491bb2449b2ced
description: Identifies whether a record has a corresponding Salesforce channel in Slack and provides the corresponding channel ID.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Look Up a Salesforce Channel in Slack Action

Identifies whether a record has a corresponding Salesforce channel in Slack and provides the corresponding channel ID.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the New Action window, select **Slack**, and then select **Look Up a Salesforce Channel in Slack**.

## Usage

To use this action, you must [connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack), and set the Find or Create a Salesforce Channel [Workflow Builder step](https://slack.com/help/articles/16749280664595-Slack-administration--Manage-access-to-Workflow-Builder-connectors#set-specific-access) in Slack to Everyone. The user you set as the canvas owner can [manage access permissions](https://slack.com/help/articles/15678967614611) in Slack to share it with others.

## Set Slack Channel Details

 
| Input Parameter | Description |
| --- | --- |
| Saleforce Record ID | Channel identifier from a previous Flow step or copied from Slack. Find a channel ID in Slack using a [channel list export](https://slack.com/help/articles/360047512554-Use-channel-management-tools#export-a-list-of-channels), or get it directly from the channel by clicking the channel header and copying the channel ID at the bottom of the page. You can’t send messages to private channels or [Slack Connect channels](https://slack.com/help/articles/115004151203-Slack-Connect-guide--Work-with-external-organizations). |
| Slack User IDs | Collection of Slack user IDs to add. Find Slack user IDs using the [Look Up a Slack User Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_look_up_slack_user.htm&release=264.0.0&type=5 "Identifies a Salesforce user's Slack ID.") action or open a user profile and click Copy member ID. |

#### See Also

- [_Slack Help Center_: Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack)
- [_Slack Help Center_: Use Salesforce channels in Slack](https://slack.com/help/articles/32664824986259-Use-Salesforce-channels-in-Slack)