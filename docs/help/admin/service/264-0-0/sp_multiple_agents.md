---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52d7787701225938b6eb72438b7fd166e8ef9b2b38fe49a75c59b88efedbe138
title: Multiple Agents in Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_multiple_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: beeebe8ed5d7880b588a6f7e01875c4b22f7b3f100e2c725fad607a2ee20bf02
description: Learn how to use multiple agents in Service Assistant to create specialized agents that provide issue resolution support for different record types, business units, and products.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Multiple Agents in Service Assistant

Learn how to use multiple agents in Service Assistant to create specialized agents that provide issue resolution support for different record types, business units, and products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <a name="sp_multiple_agents__image_scz_pgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_multiple_agents__image_scz_pgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case, Messaging, and Voice</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note This section provides reference guidance for the configuration and use of multiple Service Assistant agents. Setup guidance is provided in [Set Up Multiple Agent Record Assignment](https://help.salesforce.com/s/articleView?id=service.sp_ma_setup.htm&type=5&language=en_US).

- [How Multiple Agents Work](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&release=264.0.0&type=5)
- [Flow Templates](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&release=264.0.0&type=5)
- [Flow Requirements](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&release=264.0.0&type=5)
- [Agent Assignment and Routing](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&release=264.0.0&type=5)
- [Default Agent](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&release=264.0.0&type=5)
- [Agent Assignment Persistence](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&release=264.0.0&type=5)
- [Testing Agent Routing](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&release=264.0.0&type=5)
- [Considerations](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&release=264.0.0&type=5)

To open the video in full screen, click [Open in full screen](https://salesforce.vidyard.com/watch/gBd3Bwy2t1XzDo711hQd2C). The video applies to both Service Assistant for Case and Messaging.

## How Multiple Agents Work

When your business spans multiple products, services, or business units, you can create multiple Service Assistant agents to have tailored issue resolution guidance for specific records. You can create up to 150 Service Assistant agents and provide them with specialized subagents, instructions, and actions.

When you have more than one agent, an autolaunched flow assigns each record to a specific agent. The flow receives the record ID and returns the API name of the agent to assign. Because every business has different routing requirements, configure the routing logic to fit yours. Start from a prebuilt flow template for cases, messaging sessions, or voice calls, or build your own flow from scratch.

Create a routing flow, and set a default agent. Every record that meets your eligibility criteria has an agent assigned. The default agent handles records that don't match the criteria and conditions in your flow or whose matched agent is deactivated. All agents use the same eligibility criteria. You can't set different eligibility criteria for different agents. See [Default Agent](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&release=264.0.0&type=5).

## Flow Templates

Instead of building your flow from scratch, create it from a prebuilt flow template for cases, messaging sessions, or voice calls. Each template is a complete autolaunched flow with the required variables, a Get Records element, a Decision element with starter routing outcomes, and an Assignment element for each outcome plus one for your default agent. For details on these elements and variables, see [Flow Requirements](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&release=264.0.0&type=5).

Each template has basic starter routing criteria that you can modify to match your business requirements. Records that don't meet your routing criteria, or whose assigned agent is inactive, are routed to the default agent.

  
| Template | Routes Based On | Starter Outcomes |
| --- | --- | --- |
| Assign Service Assistant Agent to Case | Case origin | Web, Email, Phone, and default agent |
| Assign Service Assistant Agent to Messaging Session | Messaging channel | SMS, Enhanced Chat, and default agent |
| Assign Service Assistant Agent to Voice Call | Call direction | Inbound, Outbound, and default agent |

To use a template, create a flow from it in Flow Builder. Update the Decision outcomes to match your routing criteria, and enter the API name of the agent that handles each outcome in the Assignment elements, including the Assignment element for your default agent. Then activate the flow and connect it to Service Assistant in the Setup Your Agent Assignment section of the Service Assistant Setup page. To access and set up the flow templates, you need the Service Planner Builder permission set.

## Flow Requirements

Whether you start from a flow template or build your own flow, your business requirements determine how you configure it. Configure your flow to route records to agents based on data like record type, origin, queue, channel, related records, and custom fields. Your agent routing flow can use these elements.

 
| Element | Role |
| --- | --- |
| Get Records | Retrieves the record with the input record ID so the flow reads the fields and related records. |
| Decision | Evaluates the record data and branches to the matching outcome. Each Decision outcome defines the conditions a record must meet, and each outcome corresponds to one agent. |
| Assignment | Sets the output variable to the API name of the agent for the outcome. |

The only requirements for your flow are that it's an autolaunched flow and includes a text input variable that receives the record ID and a text output variable that returns the API name of the agent to assign.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23304e307">Variable</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23304e310">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23304e313">Availability</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23304e316">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d23304e307 ">
              <ul>
                <li><code>caseId</code></li>

                <li><code>messagingsessionId</code></li>

                <li><code>voicecallId</code></li>

              </ul>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d23304e310 ">Text (String)</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d23304e313 ">Available for input</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d23304e316 ">Receives the record ID to look up.</td>

          </tr>
          <tr class="">
            <td data-label="Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d23304e307 "><code>BotDefinitionDeveloperName</code></td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d23304e310 ">Text (String)</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d23304e313 ">Available for output</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d23304e316 ">Returns the API name of the agent to assign to the record.</td>

          </tr>
        </tbody>
      </table>

In each Assignment element, add your output variable and set the Value field to the API name of the agent you want to assign. Find the API name in the agent's detail page in Setup. We recommend naming the output variable `BotDefinitionDeveloperName`, but you can use any name.

Setup guidance for the multiple agent feature is provided in [Set Up Multiple Agent Record Assignment](https://help.salesforce.com/s/articleView?id=service.sp_ma_setup.htm&type=5&language=en_US). We provide steps for creating the required input and output variables, adding a Get Records element, and connecting your flow to Service Assistant. We also provide general guidance for setting up the Decision element, outcome conditions, and Assignment elements. However, configure those elements according to your business requirements.

If you have an existing record routing flow, use it for Service Assistant if it's autolaunched and includes the required input and output variables.

Service Assistant supports assigning agents based on related records, like Account or Contact. In your Get Records element, select **Also get related records** and choose the relationships you need.

## Agent Assignment and Routing

The agent assignment flow runs only after a record meets your eligibility criteria. All agents share the same eligibility flow. You can't assign different eligibility flows to different agents.

The eligibility flow and the agent assignment flow are separate flows that serve distinct purposes. The eligibility flow determines whether a record is eligible for a service plan. The agent assignment flow determines which agent handles that record. While it's possible to adapt your eligibility flow and set it as your multiple agent assignment flow, we don't recommend this approach. The two flows contain different variable names and configurations, which can make the flow difficult to maintain and troubleshoot. For the best results, create a dedicated autolaunched flow for agent assignment.

When a record meets your eligibility criteria, your assignment flow runs and Service Assistant evaluates which agent to assign.

- If no agent assignment flow is configured, Service Assistant assigns your default agent.
- If an agent assignment flow is configured, it evaluates the record against your routing conditions and returns the API name of the matching agent. If that agent is active, Service Assistant assigns it.
- If the flow returns no match or an error, or the agent is inactive, the result depends on the scenario. See [Default Agent](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&release=264.0.0&type=5).

When a record is opened and meets your eligibility criteria, the assignment flow runs automatically based on the current record data.

- For Case, the agent assigned is based on the fields and objects set in your Service AI grounding configuration.
- For Messaging and Voice, the agent assigned is based on the customer intent and issue stated in the initial transcript of the session or call.

## Default Agent

Every record that meets your eligibility criteria is assigned to an agent. If your eligibility criteria and routing flow account for a defined set of record types you want Service Assistant to handle, the default agent handles all the record types you haven't specified in your flow.

If Service Assistant is configured to handle a wide variety of record types, your flow can miss some record types, and those records route to the default agent automatically. Common scenarios include:

- A new record type is added after your flow is built but isn't yet mapped to an agent.
- A record has a valid record type, but a field used in the decision outcome (like origin or a custom field) is empty or set to a value your flow doesn't handle.

Because the default agent can be assigned to a range of record types that aren't defined in your flow, we recommend configuring it as a generalist, not a specialist. Keep its subagents, instructions, and actions general enough to handle a range of records. If the default agent is configured for specific record types, service plans can contain incorrect guidance or no subagent is found to assign to the record.

As a best practice, try to address as many record types in your flow as possible. Always review your flow regularly, especially when you add record types or business units, or modify conditions and outcomes set in your flow.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23304e479">When the Default Agent Is Used</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23304e482">When the Default Agent Isn't Used</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="When the Default Agent Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d23304e479 ">
              <p>In the listed scenarios, the default agent is automatically assigned, and the
                component doesn't show a notification of the assignment.</p>
              <ul>
                <li>No routing flow is configured.</li>

                <li>The routing flow runs successfully but returns an empty or null value.</li>

                <li>A record doesn't match any conditions defined in your flow.</li>

              </ul>
            </td>

            <td data-label="When the Default Agent Isn't Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d23304e482 ">
              <p>In the listed scenarios, the default agent isn't assigned to the record, and you see this
                error message: "An agent wasn't assigned to the record. Ask your admin to check
                the agent assignment flow and make sure all agents are activated."</p>
              <ul>
                <li>The routing flow encounters an error or timeout.</li>

                <li>The flow returns an invalid or inactive agent API name.</li>

                <li>The assigned agent is deactivated after assignment.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Agent Assignment Persistence

Once an issue is identified based on the record data, the assigned agent:

- Assigns a subagent to the record.
- Generates the plan summary for Case and Messaging.
- Generates the first step of the plan for Voice.

Once both an agent and subagent are assigned, the agent assigned to the record persists for the lifetime of the record. If the record data changes or the customer's intent changes, a new agent isn't assigned. The assigned agent checks its subagents and switches to a different subagent if one can better help with the new issue. If the issue or record data changes are associated with a different agent entirely, the record keeps its assigned agent.

For example, if a customer starts off with a transaction decline, which is handled by a Transactions agent, and later asks for help resetting their account password, which is handled by an Account Management agent, the agent isn't reassigned. In that case, Service Assistant shows a message like: "I can't help with this issue. Consult the company documentation for assistance."

If the flow encounters an error, or the assigned agent is deactivated after assignment, Service Assistant doesn't reassign the record to the default agent, and service reps see an error. See [Default Agent](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&release=264.0.0&type=5).

## Testing Agent Routing

Testing agent routing is manual, and you have two ways to verify that records route to the agent you expect.

- Test your flow in Flow Builder with the Debug tool. Enter the record ID of a record that you expect to match a specific agent in your flow, and confirm that the flow returns that agent's API name.
- Create a record that matches each routing condition in your flow, and start a service plan. Then review the subagent name shown in the summary text to confirm that the correct agent is assigned.

The subagent name in the plan summary corresponds to the agent assigned to the record. For example, if you see "Service Plan Available: Order Refund," the assigned agent uses the Order Refund subagent. If the subagent isn't what you expect, review your Decision element conditions and Assignment element values to confirm that they match your routing criteria.

## Considerations

- Each new agent you create is assigned its own agent user. Give each agent a unique name so that you can tell your agents apart and reference the correct API name in your routing flow.
- The flow executes under the ServicePlanner User's Run Flows permission provided by the Einstein Agent User profile assigned to the agent. Service reps don't require access to the flow.
- Agent API names are case-sensitive. The API name returned by your flow requires an exact match with the Service Assistant agent's API name, including capitalization and underscores.
- Make sure that routing fields are populated before Service Assistant creates a service plan summary. If a field used in your routing criteria is empty or incorrect when Service Assistant starts to generate a service plan summary, your flow runs based on that incomplete data and can assign the wrong agent.