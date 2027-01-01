---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba1df2699f0f2c869ab2fa2e3018dd0a179268dde959d5304b487484f4cce8de
title: Get Ready for Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_prep.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_prep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47b48fbda3113ed3efa2eb77e9201396a655c4ddb4707be8615268713b3c7ace
description: Before you set up Service Assistant, plan your use cases, choose a plan type for Case, set eligibility controls, prepare your grounding data, and plan your agent assignment strategy.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Get Ready for Service Assistant

Before you set up Service Assistant, plan your use cases, choose a plan type for Case, set eligibility controls, prepare your grounding data, and plan your agent assignment strategy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Determine Use Cases

We recommend taking time to think through which issue types are most relevant for Service Assistant. Here are a few planning considerations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:23.076923076923077%">
          <col style="width:76.92307692307692%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87784e63">Planning Consideration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87784e66">Questions to Consider</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Planning Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e63 ">Identify pain points and opportunities.</td>

            <td data-label="Questions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e66 ">
              <ul>
                <li>What tasks take up a significant amount of your service reps' time?</li>

                <li>Which of these tasks are repetitive or predictable, such as data entry and
                  providing standard responses?</li>

                <li>Do you want to automate high-volume cases or messaging sessions?</li>

                <li>Which case types or conversation types have the highest volume, and what is
                  the potential time saved per record?</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Planning Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e63 ">Define use cases.</td>

            <td data-label="Questions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e66 ">
              <p>Should Service Assistant handle simple, straightforward cases and messaging
                sessions, or does your company need assistance with more complex scenarios?</p>
              <p style="margin-bottom:0;">Try to prioritize case types and conversation types that are likely to see the
                greatest improvement in efficiency and accuracy. Service Assistant reduces the
                need for reps to dig through company policies and documents by grounding service
                plans in your company data through subagents, instructions, and data
                libraries.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Planning Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e63 ">Determine who uses Service Assistant.</td>

            <td data-label="Questions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e66 ">
              <p>Is Service Assistant intended to accelerate onboarding for new reps or to enhance
                the productivity and accuracy of experienced reps?</p>
              <p>Guidance plans are well suited for training newer reps because they produce a
                structured, step-by-step checklist that walks reps through repetitive, predictable
                case types.</p>
              <p style="margin-bottom:0;">Tenured reps managing complex cases benefit from dynamic plans that adapt in real
                time, surfacing next best actions without requiring manual plan redrafts.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Define Your Service Plan Experience

Each plan type delivers a different experience for service reps. Messaging only supports dynamic plans, the real-time, conversational experience. Case supports both guidance and dynamic plans, and different features are available depending on the plan type you choose. You can only have one type enabled at a time.

Here’s an overview of the differences between guidance and dynamic plans to help determine which fits your team's workflow and case types.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:40%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87784e159">Comparison Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87784e162">Guidance Plan</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87784e165">Dynamic Plan</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Comparison Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e159 ">What it is</td>

            <td data-label="Guidance Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e162 ">Static, checklist-style plan organized into resolution phases.</td>

            <td data-label="Dynamic Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e165 ">Real-time, conversational workflow that adapts as the record evolves</td>

          </tr>
          <tr class="">
            <td data-label="Comparison Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e159 ">Availability</td>

            <td data-label="Guidance Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e162 ">Case-only. Guidance plans are the default plan type and enabled
              automatically.</td>

            <td data-label="Dynamic Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e165 ">
              <p>Case and Messaging Session</p>
              <p style="margin-bottom:0;">To use dynamic plans for case, turn on the feature in the Service Assistant setup
                page. You can’t use dynamic plans and guidance plans at the same time.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Comparison Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e159 ">Best suited for</td>

            <td data-label="Guidance Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e162 ">Case types with stable, predictable resolution workflows where the steps are
              consistent across records.</td>

            <td data-label="Dynamic Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e165 ">Case types where the resolution path changes as information comes in, or where
              reps benefit from real-time adaptation.</td>

          </tr>
          <tr class="">
            <td data-label="Comparison Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e159 ">Agent Chat</td>

            <td data-label="Guidance Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e162 ">Not available by default. Enable the chat feature in the Service Assistant
              Setup Page.</td>

            <td data-label="Dynamic Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e165 ">Available by default.</td>

          </tr>
          <tr class="">
            <td data-label="Comparison Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e159 ">Adaptability to record updates</td>

            <td data-label="Guidance Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e162 ">Updates to the case are tracked through your Service AI grounding
              configuration, but the plan isn’t actively updated. To manually update the plan, a
              Service rep clicks <strong class="uicontrol">Redraft Plan</strong>.</td>

            <td data-label="Dynamic Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e165 ">
              <p>Steps automatically update when new information arrives.</p>
              <ul>
                <li>For Case, monitoring of the case record is completed through the fields and
                  objects set in your Service AI Grounding configuration.</li>

                <li>For the Messaging session, Service Assistant is grounded in the entire
                  transcript and updates automatically to all context changes.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Comparison Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e159 ">Agent action support</td>

            <td data-label="Guidance Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e162 ">Available through Agent Chat only. Service reps must ask the agent to launch an
              action. Service Assistant isn’t proactive. To surface task automation directly in
              plan steps, add quick actions, which appear as buttons that service reps can
              manually launch.</td>

            <td data-label="Dynamic Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d87784e165 ">Actions appear automatically in plan steps. Reps can execute them manually, or
              they can run automatically based on your configuration.</td>

          </tr>
        </tbody>
      </table>

## Set Controls for Service Assistant

After defining your use cases, configure eligibility criteria for each object you plan to support. Eligibility criteria are a set of rules defined in an autolaunched flow that control when a record can have a service plan.

Each object requires its own eligibility flow. If you’re setting up Service Assistant for both Case and Messaging Session, you must create and configure a separate eligibility flow for each object.

- For case, your eligibility flow controls which cases receive a service plan. For example, you can set conditions that make service plans available only for cases that originate from email or are assigned to a specific queue. We provide a flow template to get started: Check Service Plan Eligibility. The flow is available in the Flows Setup page.
- For messaging, your eligibility flow controls which messaging sessions receive a service plan. An important difference from Case is that the service rep handling the session must have direct access to the eligibility flow. Unlike Case, where the flow runs under the ServicePlanner User's permissions, eligibility criteria for messaging requires that your grant service rep direct access permissions to the flow.

For more details, see [Service Plan Eligibility Criteria](https://help.salesforce.com/s/articleView?id=service.sp_eligibility_reference.htm&release=264.0.0&type=5 "Eligibility criteria determine which cases, messaging sessions, and voice calls get a service plan. Set the criteria in an autolaunched flow, and learn what service reps see when a record is or isn't eligible.").

## Plan for Multiple Service Assistant Agents

If your business spans multiple products, services, or business units, you can create multiple Service Assistant agents and route records to the appropriate agent based on record data. Each agent can be configured with its own specialized subagents, instructions,and data libraries. You can create up to 100 Service Assistant agents. Creating multiple Service Assistant agents is optional.

Agent assignment requires an agent assignment autolaunched flow that runs after a record meets your eligibility criteria. The eligibility flow determines whether a record gets a service plan. The assignment flow determines which agent handles it. The two flows must be configured independently.

Each supported object requires its own eligibility flow and its own agent assignment flow. Unlike eligibility criteria, we don’t provide a flow template for agent assignment. You must create a flow that's based on your specific business requirements.

 
| Planning Consideration | Questions to Consider |
| --- | --- |
| Define your agent scope. | Decide how many agents you need and what each one specializes in. Each agent can be configured with its own subagents and instructions. For data libraries, you can assign each agent its own library grounded in specific files using the Files data type, or you can reuse the same knowledge data library across agents and set different filtering conditions using data categories from the Knowledge Settings table. This allows you to make sure that articles surfaced in plan steps are tailored to the specific business unit or issue type each agent handles. |
| Define your routing criteria. | Determine what record data you want to use to route records to agents, such as record type, case origin, related records, or custom fields. Your routing criteria drive the Decision element logic in your assignment flow. |
| Plan your default agent. | Every record that meets eligibility must be assigned to an agent. You must designate a default agent that handles records that don’t match any condition in your flow or whose matched agent is deactivated. Configure the default agent as a generalist rather than a specialist because it may receive a wide range of record types. |

## Prepare Your Data

Prepare your grounding data to make sure that Service Assistant has the information it needs to create accurate and trusted service plans. Each grounding source requires planning before setup. This section covers the grounding spaces supported across all objects and plan types..

## Prepare Your Subagents

Subagents and instructions are required grounding sources for both Case and Messaging session. They define the overall resolution context for Service Assistant, establishing the issue type, the scope of what Service Assistant should address, and the high-level resolution flow it follows throughout the plan. Service Assistant reasons within these boundaries at every step, so your subagent design is the foundation that everything else builds on.

When a record comes in, Service Assistant matches it to a subagent based on the subagent description, which drives which instructions and knowledge articles are used to build the plan. The subagent description is the reasoning anchor for the entire plan. It tells Service Assistant what issue it's resolving, which knowledge articles to search, and what boundaries to stay within at every step.

You don't need a separate subagent for every variation of an issue type. By listing specific subtypes and keywords in the subagent description, one well-structured subagent can cover a wide range of related variations. For example, one Payroll Issues subagent can cover missing paychecks, direct deposit errors, and incorrect deductions. Service Assistant uses the description to match the record to the right subagent and pull the relevant details from your grounding sources at run time.

Dynamic plans also require at least one standard subagent, either General CRM or General FAQ, to provide Service Assistant with conversational abilities and let reps complete general tasks like updating a record or drafting an email, since the standard actions for these tasks are included in the standard subagents.

Because subagent structure directly drives the quality of the service plan, invest time in design before setup. Before setup, review these resources:

- [Grounding Service Assistant with Subagents](https://help.salesforce.com/s/articleView?id=service.sp_topics_start.htm&type=5&language=en_US)
- [Subagent Best Practices](https://help.salesforce.com/s/articleView?id=service.sp_topics_pb.htm&type=5&language=en_US)
- [Subagent Strategy](https://help.salesforce.com/s/articleView?id=service.sp_topics_strategy.htm&type=5&language=en_US)
- [Agent Chat in Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&release=264.0.0&type=5 "Agent chat gives service reps a conversational way to ask Service Assistant questions, look up knowledge, and run actions in the Service Assistant component as they work on a record.")

## Prepare Your Knowledge Articles

With Agentforce Data Libraries, you can ground Service Assistant in your knowledge base. Service Assistant chunks and indexes your knowledge articles so it can search for and select relevant information to include in service plan steps. The structure, formatting, and data quality of your articles have a direct effect on the information surfaced in plan steps.

In dynamic plans, retrieval is fresh at every step. Rather than retrieving once at plan creation, Service Assistant runs a new search against your knowledge articles and instructions each time it generates a step, incorporating the most relevant information available at that moment. This means plan quality improves when your articles are detailed, well-structured, and aligned to the issue types your subagents cover.

Producing high-quality service plans grounded in your knowledge base requires that you configure your data library to our recommended guidelines and that your knowledge base is optimized for retrieval and grounding.

We provide recommended guidelines for configuring your data library. In addition, we provide general knowledge authoring principles and information on structuring articles to help make sure you receive the most detailed and contextual plans from Service Assistant.

Our guidance covers Salesforce Knowledge. Service Assistant supports all Agentforce Data Library types, and Knowledge Data is the standard type. For other data types, follow the general Agentforce guidance.

Before setup, review these resources:

- [Grounding Service Assistant with Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_knowled_topics.htm&language=en_US&type=5)
- [Best Practices for Grounding Service Assistant in Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_knowledge_practices.htm&type=5&language=en_US)

Knowledge grounding is optional. If you decide to use Agentforce Data Libraries, take the steps in [Set Up Knowledge Grounding](https://help.salesforce.com/s/articleView?id=service.sp_ka_setup.htm&language=en_US&type=5).

## Prepare Your Agent Actions

Service Assistant supports standard and custom Agentforce Actions to automate plan steps. Unlike subagents, there is no Service Assistant-specific configuration guidance for actions. Action setup and use follow the standard Agentforce guidelines.

Before setup, identify the tasks in your use cases that are good candidates for automation. Take stock of your existing flows, Apex classes, and prompt templates that could serve as the basis for custom actions so you're not starting from scratch during setup. Make sure each action you plan to use has a clear description, inputs, and outputs. Service Assistant uses action metadata to match actions to plan steps, so precise descriptions are important for accurate matching. Custom Lightning component action types are also supported that you must configure to your business requirements.

How actions surface to reps differs by plan type. In dynamic plans, actions are surfaced automatically within plan steps when Service Assistant determines an action is available to complete the current step. In guidance plans, actions are available through Agent Chat only. Reps must ask Service Assistant to run an action rather than having it offered proactively. Service Assistant isn’t a proactive agent when using guidance plans.

For more details,see these resources:

- [Best Practices for Agent Action Instructions](https://help.salesforce.com/s/articleView?id=ai.agent_action_instructions_best_practices.htm&type=5&language=en_US)
- [Create a Custom Agent Action](https://help.salesforce.com/s/articleView?id=ai.custom_agent_actions.htm&type=5&language=en_US)