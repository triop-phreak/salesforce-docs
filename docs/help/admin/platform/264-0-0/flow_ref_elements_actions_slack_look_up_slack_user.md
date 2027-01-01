---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85cf17c5ce1213d59e69b4735e003da3beaf60082233776c45bd72f5a5522cc2
title: Look Up a Slack User Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_slack_look_up_slack_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_look_up_slack_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4be76b59e58ed7cd0482ead4dd7a80b0f034836d99e89163acb56cc133240d9f
description: Identifies a Salesforce user's Slack ID.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Look Up a Slack User Action

Identifies a Salesforce user's Slack ID.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the New Action window, select **Slack**, and then select **Look Up a Slack User**.

## Usage

To use this action, first [connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack), and ensure the user’s Slack and Salesforce accounts are mapped.

This behind-the-scenes step is required for adding a user to a channel and sending direct messages to their Salesforce app. For example, you can use the Get Records action to look up a Salesforce user, and then use Look Up a Slack User to find their corresponding Slack user ID. You can store the ID and use it in subsequent Flow actions.

## Set Slack Channel Details

 
| Input Parameter | Description |
| --- | --- |
| Salesforce User ID | The Salesforce user ID to look up |

## Store Output Values

 
| Input Parameter | Description |
| --- | --- |
| Slack User ID | Corresponding Slack user identifier |

#### See Also

- [_Slack Help Center_: Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack)