---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 857783f965bf039c506b7b2b163dc05ed1df1155b1afe9bbe32ceb20b1ff0967
title: Get Opportunity Content Note Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_elements_actions_get_opp_content_note.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_get_opp_content_note.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a98e7ddf1b84b933e84c529765d452c94c4018f46f1fbbe456018fd0227bb353
description: Get the most recent content note data for the specified opportunity record. This action is used in the Get Opportunity Grounding Data flow as part of Agentforce Pipeline Management.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Get Opportunity Content Note Action

Get the most recent content note data for the specified opportunity record. This action is used in the Get Opportunity Grounding Data flow as part of Agentforce Pipeline Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the New Action window, search for Content Note, and then select **Get Opportunity Content Note**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

 
| field | description |
| --- | --- |
| **Content Note ID** | Required. The ID of the content note record associated with the opportunity. |

## Store Output Values

 
| field | description |
| --- | --- |
| **Content** | The content note data in plain text format. |

## Usage

The Get Opportunity Content Note action is a part of the Get Opportunity Grounding Data flow. It’s primarily used with Agentforce Pipeline Management.

## Limitations

This action is limited to usage within a flow. It can’t be invoked through other methods such as Apex, REST API, Agentforce, Prompt Studio, or Einstein Bots. While actions can typically be invoked through frameworks such as InvocableActionService, this specific action is restricted to flows.