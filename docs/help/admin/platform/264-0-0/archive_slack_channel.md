---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a9a3f9daf9d2c3ec6692689734970fc1e698df5c68c1f5484a576e440893087
title: Archive Slack Channel Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_slack_channel.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_slack_channel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c98982c7ee62d21cb996f9d15ec7f0a808fb821ed81caf4242f94c18cfc6931
description: Archives a channel in Slack. Archived channels in Slack are closed to new activity, but the message history is retained.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Archive Slack Channel Action

Archives a channel in Slack. Archived channels in Slack are closed to new activity, but the message history is retained.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the New Action window, select **Slack**, and then select **Archive Slack Channel**.

## Usage

To use this action, first [connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack), and set the Archive Slack Channel [Workflow Builder step](https://slack.com/help/articles/16749280664595-Slack-administration--Manage-access-to-Workflow-Builder-connectors#set-specific-access) in Slack to Everyone. The user you set as the canvas owner can [manage access permissions](https://slack.com/help/articles/15678967614611) in Slack to share it with others.

## Set Connection Values for Slack

 
| Input Parameter | Description |
| --- | --- |
| Slack Channel ID | ID of the Slack channel being archived. |

#### See Also

- [_Slack Help Center_: Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack)
- [_Slack Help Center_: Archive or delete a channel](https://slack.com/help/articles/213185307-Archive-or-delete-a-channel)