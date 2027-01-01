---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98c25327a93b387f1d2826463813dc41306f7f71e909a3e3cb6665c911f3d7dd
title: Create a Salesforce Channel in Slack Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_slack_create_salesforce_channel.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_create_salesforce_channel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 271e9e824ececd71f055e62b6d97725c561482f3c5e9c643889b60bf9d6e37a2
description: Creates a Slack channel associated with the Salesforce record selected in your flow. This channel becomes discoverable through other flow actions, record unfurls, and Slack list views.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create a Salesforce Channel in Slack Action

Creates a Slack channel associated with the Salesforce record selected in your flow. This channel becomes discoverable through other flow actions, record unfurls, and Slack list views.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the New Action window, select **Slack**, and then select **Create a Salesforce Channel in Slack**.

## Usage

To use this action, first [connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack), and set the Create a Salesforce channel [Workflow Builder step](https://slack.com/help/articles/16749280664595-Slack-administration--Manage-access-to-Workflow-Builder-connectors#set-specific-access) in Slack to Everyone. The [default Salesforce channel privacy settings](https://slack.com/help/articles/32665140498195-Set-up-and-manage-Salesforce-channels-in-Slack#manage-configurations) or your Slack workspace control the channel type.

## Set Slack Channel Details

 
| Input Parameter | Description |
| --- | --- |
| Salesforce Record ID | The ID of the triggering record that’s associated with the channel. |

## Store Output Values

 
| Input Parameter | Description |
| --- | --- |
| Slack Channel ID | Unique identifier for the created channel that’s used in subsequent Flow actions. |

#### See Also

- [_Slack Help Center_: Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack)
- [_Slack Help Center_: Use Salesforce channels in Slack](https://slack.com/help/articles/32664824986259-Use-Salesforce-channels-in-Slack)