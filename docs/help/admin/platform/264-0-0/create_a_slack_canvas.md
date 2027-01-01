---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cad9f071ee4ca250028569074cbcf10ea348949fef1f73781eda46e931e6a3d7
title: Create a Slack Canvas Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/create_a_slack_canvas.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.create_a_slack_canvas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aae9f66d057e5f19b6eaf4d9303238559ed92f9f657d1305e5050570cebba83e
description: Creates a canvas in Slack. A Slack canvas is a surface built into Slack where you can create and share fully-formatted content.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create a Slack Canvas Action

Creates a canvas in Slack. A Slack canvas is a surface built into Slack where you can create and share fully-formatted content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the New Action window, select **Slack**, and then select **Create a Slack Canvas**.

## Usage

To use this action, first [connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack), and set the Create a Canvas [Workflow Builder step](https://slack.com/help/articles/16749280664595-Slack-administration--Manage-access-to-Workflow-Builder-connectors#set-specific-access) in Slack to **Everyone**. The user you set as the canvas owner can [manage access permissions](https://slack.com/help/articles/15678967614611) in Slack to share it with others.

## Set Slack Canvas Details

 
| Input Parameter | Description |
| --- | --- |
| Title | Title for your new canvas. |
| Owner Slack ID | The Slack user ID of the canvas owner. Find Slack user IDs using the [Look Up a Slack User Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_look_up_slack_user.htm&release=264.0.0&type=5 "Identifies a Salesforce user's Slack ID.") action or open a user profile and click **Copy member ID**. |

## Store Output Values

 
| OUTPUT Parameter | Description |
| --- | --- |
| Canvas ID | Unique ID for the Slack canvas. |
| Canvas Permalink | Unique URL used to share the canvas in Slack. |

#### See Also

- [_Slack Help Center_: Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack)
- [_Slack Help Center_: Use a canvas in Slack](https://slack.com/help/articles/203950418-Use-a-canvas-in-Slack)