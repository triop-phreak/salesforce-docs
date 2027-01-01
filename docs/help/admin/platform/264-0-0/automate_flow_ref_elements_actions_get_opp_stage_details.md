---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c63b8c266852b8d700873c86f86b511c0b972c7be953e37a3d083fcee6165ca
title: Get Opportunity Stage Details Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_elements_actions_get_opp_stage_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_get_opp_stage_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e6ea0f801368df8f754fbe77111cc7a81b30ffdbf0b838758bfcc940327f6cb
description: Get the names and descriptions of the stages associated with the specified opportunity record. This action is used in the Get Opportunity Grounding Data flow as part of Agentforce Pipeline Management.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Get Opportunity Stage Details Action

Get the names and descriptions of the stages associated with the specified opportunity record. This action is used in the Get Opportunity Grounding Data flow as part of Agentforce Pipeline Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the New Action window, search for Stage Details, and then select **Get Opportunity Stage Details**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

 
| field | description |
| --- | --- |
| **Opportunity ID** | Required. The ID of the opportunity record to retrieve the stage details for. |

## Store Output Values

 
| field | description |
| --- | --- |
| **Stage Details** | The collection of stage names and descriptions for the specified opportunity record. |

## Usage

The Get Opportunity Stage Details action is a part of the Get Opportunity Grounding Data flow. It’s primarily used with Agentforce Pipeline Management.

## Limitations

This action is limited to usage within a flow. It can’t be invoked through other methods such as Apex, REST API, Agentforce, Prompt Studio, or Einstein Bots. While actions can typically be invoked through frameworks such as InvocableActionService, this specific action is restricted to flows.