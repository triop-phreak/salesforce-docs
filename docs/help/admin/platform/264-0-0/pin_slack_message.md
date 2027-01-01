---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a817375960482488d13414de9a6e5551b9dac6cd5163e302d91241d701e1202b
title: Pin Slack Message Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/pin_slack_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.pin_slack_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84351edb676b7e13b2665f19c19bbc68043faf0195f53be59ac63f9ee405e9da
description: Pins a message to the top of a Slack channel.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Pin Slack Message Action

Pins a message to the top of a Slack channel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the New Action window, select **Slack**, and then select **Pin Slack Message**.

## Usage

To use this action, you must [connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack), and set the Pin a message [Workflow Builder step](https://slack.com/help/articles/16749280664595-Slack-administration--Manage-access-to-Workflow-Builder-connectors#set-specific-access) in Slack to Everyone.

## Set Connection Values for Slack

 
| Input Parameter | Description |
| --- | --- |
| Slack Channel ID | ID of the Slack channel to pin a message to. |
| Slack Message ID | ID of the message to be pinned. |

#### See Also

- [_Slack Help Center_: Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack)
- [_Slack Help Center_: Add and manage tabs in channels and direct messages](https://slack.com/help/articles/32562841868307-Add-and-manage-tabs-in-channels-and-direct-messages)