---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24d7f47e6f1bb36a2d5cb2cb4d407cb26113d5257a25ffb97dd98ce8ff7e465e
title: Service Assistant General Features Billing and Consumption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_billing_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_billing_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbd273d7610ec4020bd47d63347251bca16772dba2afdfc9bbe4696b2c1fa43f
description: Understand billing and consumption for the general Service Assistant features when you have the Agentforce for Service or Agentforce 1 licenses.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Service Assistant General Features Billing and Consumption

Understand billing and consumption for the general Service Assistant features when you have the Agentforce for Service or Agentforce 1 licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- [Feature Consumption](https://help.salesforce.com/s/articleView?id=service.sp_billing_agentforce.htm&release=264.0.0&type=5)
- [Billing Details for Agent Actions](https://help.salesforce.com/s/articleView?id=service.sp_billing_agentforce.htm&release=264.0.0&type=5)
- [Billing Details for Knowledge Grounding](https://help.salesforce.com/s/articleView?id=service.sp_billing_agentforce.htm&release=264.0.0&type=5)

## Feature Consumption

Service Assistant doesn't draw down Flex Credits for standard AI usage within either the Agentforce for Service or Agentforce 1 for Service licenses. Standard AI usage for Service Assistant is defined as general service plan processing and creation:

- The creation of an issue and record summary when the record meets your eligibility criteria.
- Manually clicking Draft Plan or Redraft Plan for guidance plans for a case.
- Manually clicking Start Plan for a dynamic service plan for case and messaging.
- Automatically starting a service plan for case, messaging, and voice.
- The creation of plan steps from your subagent instructions (known as subagent-based steps).

For dynamic plans for case, messaging, and voice, Service Assistant doesn't have a separate conversation billing type, so your Flex Credits aren't consumed for the end-to-end conversational workflow. The end-to-end workflow is defined as the period from when a service plan begins to when the plan is closed.

However, certain events that occur within the workflow draw down Flex Credits or Data 360 credits. Such events include knowledge retrieval, which draws down Data 360 credits, and agent actions that service reps request in the agent chat or that require them to complete a field or confirm the action, which draw down Flex Credits when the reps don't have the [Unmetered User Based AI permission set license](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&type=5&language=en_US).

This table summarizes the consumption for Service Assistant features that are available across all supported objects and plan types.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.003300330033%">
        <col style="width:33.66336633663366%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68320e120">Feature</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68320e123">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68320e126">Consumption</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e120 ">Issue and record summary</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e123 ">
            <p>Creation of an issue and record summary for cases and messaging sessions when the
              <a href="https://help.salesforce.com/s/articleView?id=service.sp_eligibility_reference.htm&amp;type=5&amp;language=en_US" target="_blank">eligibility criteria</a> for the record are met.
            </p>
            <p style="margin-bottom:0;">Voice service plans don't provide an issue and record summary. The first step of the
              plan is shown by default. </p>
          </td>

          <td data-label="Consumption" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e126 ">None. Included with the Agentforce for Service or Agentforce 1 add-ons. Neither Flex
            Credits nor <span>Data 360</span> credits are drawn down.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e120 ">Service plan</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e123 ">
            <p>A service plan starts in several ways based on the object. The starting of the service
              plan doesn't draw down Flex Credits.</p>
            <ul>
              <li>Clicking Draft Plan or Redraft Plan for guidance plans. Guidance plans are supported for
                case only.</li>

              <li>Clicking Start Plan for dynamic plans for a case or messaging session.</li>

              <li>Automatically starting a service plan for a case, messaging session, or voice call
                without a service rep clicking Start Plan.</li>

            </ul>
          </td>

          <td data-label="Consumption" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e126 ">
            <p>None for starting the plan. Included with the Agentforce for Service or Agentforce 1
              add-ons. Neither Flex Credits nor <span>Data 360</span> credits are drawn down when
              the plan starts.</p>
            <p style="margin-bottom:0;">If you use knowledge grounding, knowledge retrieval occurs automatically at each step of a
              dynamic plan and when a guidance plan is drafted. Your <span>Data 360</span> credits
              are drawn down. See <a href="https://help.salesforce.com/s/articleView?id=service.sp_billing_agentforce.htm&amp;release=264.0.0&amp;type=5">Billing Details for Knowledge Grounding</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e120 ">Subagent-based steps</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e123 ">
            <p style="margin-bottom:0;">Creation of plan steps from subagent instructions. </p>
          </td>

          <td data-label="Consumption" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e126 ">None. Included with the Agentforce for Service or Agentforce 1 add-ons. Neither Flex
            Credits nor <span>Data 360</span> credits are drawn down.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e120 ">Knowledge grounding</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e123 ">
            <p style="margin-bottom:0;">Creation of plan steps from your data with Agentforce Data Libraries. This
              feature is optional. See <a href="https://help.salesforce.com/s/articleView?id=service.sp_knowled_topics.htm&amp;type=5&amp;language=en_US" target="_blank">Knowledge Grounding</a>.</p>
          </td>

          <td data-label="Consumption" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e126 ">
            <p>Consumption is based on <span>Data 360</span> usage. Your <span>Data 360</span> credits are drawn down. Flex Credits aren't drawn down.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=service.sp_billing_agentforce.htm&amp;release=264.0.0&amp;type=5">Billing Details
                for Knowledge Grounding</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e120 ">Agent actions</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e123 ">
            <p style="margin-bottom:0;">Execution of standard and custom Agentforce actions that automate the completion of plan
              steps. Service Assistant can run actions automatically in a plan step, or a service rep can
              confirm an action or request it in the agent chat.</p>
          </td>

          <td data-label="Consumption" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e126 ">
            <p>None. Included with the Agentforce for Service or Agentforce 1 add-ons.</p>
            <p>All actions execute under the ServicePlanner User's permissions and don't draw down Flex
              Credits when the action executes automatically. If an action requires user input or
              confirmation from the service rep, they must have the <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&amp;type=5&amp;language=en_US" target="_blank">Unmetered User Based AI permission set license</a>
              assigned for the action to not draw down Flex Credits. If the permission set license isn't
              assigned, Flex Credits are drawn down.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=service.sp_billing_agentforce.htm&amp;release=264.0.0&amp;type=5">Billing Details for
                Agent Actions</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e120 ">Service Assistant agent chat</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e123 ">
            <p>Sending messages with the chat box, such as asking for knowledge information, looking up
              customer information, and requesting agent actions.</p>
            <p style="margin-bottom:0;">Supported in Service Assistant for Case, Messaging, and Voice.</p>
          </td>

          <td data-label="Consumption" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e126 ">
            <p>None for sending messages. Included with the Agentforce for Service or Agentforce 1
              add-ons. Flex Credits aren't drawn down.</p>
            <p>When a service rep asks a question and Service Assistant retrieves knowledge to answer
              it, your <span>Data 360</span> credits are drawn down. See <a href="https://help.salesforce.com/s/articleView?id=service.sp_billing_agentforce.htm&amp;release=264.0.0&amp;type=5">Billing Details for
                Knowledge Grounding</a>.</p>
            <p style="margin-bottom:0;">Agent actions that a service rep requests in the chat can draw down Flex Credits. See
              <a href="https://help.salesforce.com/s/articleView?id=service.sp_billing_agentforce.htm&amp;release=264.0.0&amp;type=5">Billing Details for
                Agent Actions</a>.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Billing Details for Agent Actions

Service Assistant supports standard and custom Agentforce actions to automate the completion of plan steps. All actions execute under the ServicePlanner User's permissions when granted access to the action's functionality: flows, Apex, prompt templates, and objects. See [Mandatory Permissions for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_permissions_mandatory.htm&type=5&language=en_US).

Whether an action draws down Flex Credits depends on how it starts and whether it involves the service rep. Actions that Service Assistant surfaces in a plan step and runs automatically don't draw down Flex Credits. If an action requires the service rep to complete a field or confirm the action, the service rep needs the [Unmetered User Based AI permission set license](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&type=5&language=en_US) assigned for the action to not draw down Flex Credits.

This table shows Flex Credit consumption for each way an action can run.

 
| Scenario | Consumption |
| --- | --- |
| Service Assistant surfaces an action in a plan step, and the action runs automatically without input or confirmation from the service rep. | Flex Credits aren't drawn down. |
| Service Assistant surfaces an action in a plan step, and the action requires the service rep to complete a field or confirm the action. | Flex Credits aren't drawn down if the service rep has the Unmetered User Based AI permission set license. If the service rep doesn't have the permission set license, Flex Credits are drawn down. |
| A service rep requests an action in the agent chat, and the action runs automatically without input or confirmation from the service rep. | Flex Credits aren't drawn down if the service rep has the Unmetered User Based AI permission set license. If the service rep doesn't have the permission set license, Flex Credits are drawn down. |
| A service rep requests an action in the agent chat, and the action requires the service rep to complete a field or confirm the action. | Flex Credits aren't drawn down if the service rep has the Unmetered User Based AI permission set license. If the service rep doesn't have the permission set license, Flex Credits are drawn down. |

## Billing Details for Knowledge Grounding

You can optionally ground service plans in your knowledge base with Agentforce Data Libraries. Service Assistant supports all data library types: Knowledge, File Uploads, and Custom Retrievers.

Service Assistant also retrieves knowledge through two types of actions that you can optionally add to your subagents: the Answer Questions with Knowledge action and custom knowledge actions, such as a [retriever action](https://help.salesforce.com/s/articleView?id=ai.data_library_retriever_action.htm&type=5&language=en_US). Adding these actions to a subagent or creating a retriever action doesn't draw down credits.

When your knowledge grounding configurations are set up and in use, only Data 360 credits are drawn down in three phases. Knowledge grounding, including knowledge actions, never draws down Flex Credits, whether or not the service rep has the Unmetered User Based AI permission set license.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:38.02281368821293%">
          <col style="width:61.97718631178707%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68320e435">Phase</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68320e438">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Phase" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e435 ">Data library setup</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e438 ">
              <p style="margin-bottom:0;">During your initial data library setup or any updates to the configuration, your data is indexed
                and chunked in Data 360. Your Data 360 credits are drawn down.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Phase" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e435 ">Service plan processing</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e438 ">
              <p>For guidance plans for a case, knowledge retrieval occurs when a service rep clicks
                Draft Plan or Redraft Plan. Service Assistant queries your indexed and chunked data to
                create knowledge-based plan steps. These steps contain a citation to the knowledge
                articles.</p>
              <p style="margin-bottom:0;">For dynamic plans for a case, messaging session, or voice call, knowledge retrieval occurs at
                every step. Each time Service Assistant creates a new step in a dynamic plan, it queries
                your data in Data 360. This query occurs automatically at every step, even when the step
                doesn't result in a knowledge-grounded step. This knowledge query applies to all knowledge
                grounding sources you configure, including the agent's assigned data library and the Answer
                Questions with Knowledge and custom retriever actions that you add to subagents. Data 360
                credits are drawn down. Flex credits aren’t drawn down.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Phase" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e435 ">Agent chat</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e438 ">When a service rep asks a question in the agent chat, Service Assistant retrieves
              knowledge using all knowledge grounding sources to answer it, including the agent's assigned
              data library and the Answer Questions with Knowledge and custom retriever actions that you
              add to subagents. Data 360 credits are drawn down. Flex credits aren’t drawn down.</td>

          </tr>
        </tbody>
      </table>

Here are specific billing details for the consumption cards, usage types, and how usage is calculated for knowledge grounding. The details apply to both a data library and knowledge actions, such as Answer Questions with Knowledge and [retriever actions](https://help.salesforce.com/s/articleView?id=ai.data_library_retriever_action.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68320e501">Consumption Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68320e504">Usage Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68320e507">How Usage Is Calculated</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Consumption Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e501 ">Data Service</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e504 ">Batch Data Pipeline</td>

            <td data-label="How Usage Is Calculated" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e507 ">Usage is calculated based on the amount of batch data processed by Data 360 data
              streams.</td>

          </tr>
          <tr class="">
            <td data-label="Consumption Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e501 ">Data Service</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e504 ">
              <p style="margin-bottom:0;">Activate DMO - Streaming</p>
            </td>

            <td data-label="How Usage Is Calculated" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e507 ">Usage is calculated based on the number of records processed in the DMO. Records
              processed are based on the number of new records created or updated in the DMO per
              Activation.</td>

          </tr>
          <tr class="">
            <td data-label="Consumption Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e501 ">Data Service</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e504 ">Data Queries</td>

            <td data-label="How Usage Is Calculated" class="slds-cell-wrap" style="vertical-align:top;" headers="d68320e507 ">Usage is calculated based on the number of records processed. The count of records
              processed depends on the structure of a query and other related factors, such as the
              total number of records in the objects being queried.</td>

          </tr>
        </tbody>
      </table>