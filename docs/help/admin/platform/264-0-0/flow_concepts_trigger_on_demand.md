---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa16bb14d0da63ac6cb9d2236c7757a4ad2d02bbb1cd9d04611a2bd98ef89c4f
title: On-Demand Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_concepts_trigger_on_demand.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_on_demand.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24a431c845d7332cd1bafff42d590c6ae8f725877dc995e43098b62528c133ee
description: Trigger on-demand flows by using external REST API calls. For example, create an automation to send an SMS message after a user signs up for a membership or clicks a button on your site.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# On-Demand Flows

Trigger on-demand flows by using external REST API calls. For example, create an automation to send an SMS message after a user signs up for a membership or clicks a button on your site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature is available in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

On-Demand Flows integrate high-scale marketing flows into external systems via API calls. Marketing admins maintain control of flow logic and messaging while developers handle the integration. This approach makes it possible for you to create personalized customer experiences that respond to real-time events from your external systems.

## Usage

Before triggering your flow, grant access to the triggering user. Learn more in [Give Users Access to Trigger On-Demand Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_on_demand_grant_perms.htm&release=264.0.0&type=5 "Before triggering on-demand flows, give the triggering user access to the flow.")

To trigger the flow, use a REST call with the standard Salesforce invocable action endpoint for the flow. For example, to trigger a flow named FLOW\_API\_NAME, use a POST call.

```
POST /services/data/v65.0/actions/custom/flow/FLOW_API_NAME
```

Before triggering the flow, you can use a REST call to get the flow description and its available inputs. For example, to get the flow description and inputs for a flow named FLOW\_API\_NAME, use a GET call.

```
GET /services/data/v65.0/actions/custom/flow/FLOW_API_NAME
```

## Inputs

Input values vary according to the input variables specified in the flow. EmailAddress, IndividualId, and TelephoneNumber are always available as input.

  
| Input | Description | Required? |
| --- | --- | --- |
| EmailAddress | The contact email address for the individual. | No |
| IndividualId | The ID for the individual Data Model Object. | Yes |
| TelephoneNumber | The contact phone number for the individual. | No |
| ProcessingPriority | The priority to give the bulk request. | No |

Each custom variable that you include in the POST request must have a corresponding variable in the flow with **Available for input** selected. Otherwise, the flow doesn't recognize the value as an input. If the flow doesn't use the data, don't include it in the POST request, and remove the variable from the flow.

#### See Also

- [Start a Flow from REST API](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_rest.htm&release=264.0.0&type=5 "Use a REST call to run an autolaunched flow by using the invocable action endpoint and setting the path to flow. For example, you can run a flow from a non-Salesforce application or piece of code. The flow retrieves data from Salesforce and returns it as an output variable in your REST call.")
- [_Action Developer Guide_: Flow Actions](https://developer.salesforce.com/docs/atlas.en-us.api_action.meta/api_action/actions_obj_flow.htm)