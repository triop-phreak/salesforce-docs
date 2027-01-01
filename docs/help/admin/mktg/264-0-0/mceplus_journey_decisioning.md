---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35bc90c36ad5e64308359c72bbd839420f87462b69e1cafc2657232d83f2d5e1
title: Create and Use the Journey Decisioning Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mceplus_journey_decisioning.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mceplus_journey_decisioning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93483ce62c9e82a698a6c6d5cc87020fa11d1872706f337504f5b6a5f72691b0
description: Harness the power of Agentforce in your journeys with the Journey Decisioning agent. The agent dynamically assigns the best customer journey and creates custom content for each individual based on real-time behavior profile details and context.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create and Use the Journey Decisioning Agent

Harness the power of Agentforce in your journeys with the Journey Decisioning agent. The agent dynamically assigns the best customer journey and creates custom content for each individual based on real-time behavior profile details and context.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement <strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38342e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38342e63 ">To build an agent in <span>Marketing Cloud Next</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38342e63 ">
              <p>Manage AI Agents AND</p>
              <p style="margin-bottom:0;">Manage Agentforce Employee Agents</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38342e63 ">To set up and configure data in <span>Data 360</span></td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38342e63 "><span>Data Cloud Architect</span></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38342e63 ">To use Agentforce in Journey Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38342e63 "><span>Marketing Cloud Engagement+</span>, access to Data Extensions, Journey Builder, and
              optionally, Automation Studio</td>

          </tr>
        </tbody>
      </table>

Learn what the [Journey Decisioning Agent](https://salesforce.vidyard.com/watch/xEvN5KGECWSp4VhCS4CBbK) can do for your business.

Work with your Salesforce admin to address the prerequisites. Then set up your agent, create your use cases, and use the Agentforce data in your journeys.

- To access Marketing Cloud Next, make sure Marketing Cloud Engagement+ is [set up and ready to use](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_administration.htm&type=5&language=en_US).
- Give your marketers [agent access](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&type=5&language=en_US).
- Optionally, set up your business units to use in Marketing Cloud Next.
- [Set up Data Cloud](https://help.salesforce.com/s/articleView?id=000389708&type=1&language=en_US) for your org.
- [Set up a data graph in Data 360](https://help.salesforce.com/s/articleView?id=mktg.mktg_data_graph_setup.htm&type=5&language=en_US) that contains the information to evaluate.
- [Create journeys in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_journey_types.htm&type=5&language=en_US). You can use up to five journeys when you create your use cases in Marketing Cloud Next.

- **[Journey Decisioning Subscriber Key Resolution](https://help.salesforce.com/s/articleView?id=mktg.mceplus_jd_subscriber_key_resolution.htm&release=264.0.0&type=5)**  
    This content describes the behavior of specific Agentforce actions related to the Marketing Cloud Engagement inputs, particularly focusing on the crucial step of resolving customer identifiers.
- **[Journey Decisioning Flows and Data Extensions](https://help.salesforce.com/s/articleView?id=mktg.mceplus_jd_flows_and_data_extensions.htm&release=264.0.0&type=5)**  
    For each use case you set up in Marketing Cloud Next, several items are automatically created for you. For each journey use case, two flows and two data extensions are created. For a flow-only use case, two flows are created, but since data extensions aren’t applicable, they aren’t created.

## Set Up Your Journey Decisioning Agent

This setup in Marketing Cloud Next ensures the correct AI features are enabled for you to use the Journey Decisioning agent.

1. Set up [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).
2. [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5&language=en_US).
3. Enable the Agentforce Employee Agent (AEA) agent. This step allows you to use the marketing-specific agent templates.
    1. From Setup, in the Quick Find box, enter Agentforce Agents and select it.
    2. Open the Agentforce Employee Agent in Agentforce Builder and turn it on.
4. Enable the Journey Decisioning agent, and open it in Agentforce Builder.
5. Your agent already contains a subagent and actions. Click on the subagent to open its details, and update the instructions. See the table below for details about updating the instructions based on your organization's preferences.
6. Open the subagent tab to show the subagent actions. Open each action respectively and update the information as needed.
7. [Customize the Journey Decisioning agent](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_custom.htm&type=5&language=en_US) by adding actions as needed.

To make the best decisions, the agent needs information about your subscribers. You can provide that information to the agent in several ways. See the table to determine how you should set up your instructions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Subagent Instructions Scenarios">
          <caption>Subagent Instructions Scenarios</caption>
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38342e318">Scenario</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38342e321">Instructions</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38342e324">How</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d38342e318 ">Your organization uses the Get Context action. This action provides a summary based
                on the data graph.</td>

              <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d38342e321 ">Replace DataGraph API Name and the Agent Version ID that are in brackets in the
                instructions. </td>

              <td data-label="How" class="slds-cell-wrap" style="vertical-align:top;" headers="d38342e324 ">
                <ul>
                  <li>Find the DataGraph API Name by opening <span>Data 360</span>, going to the
                    Data Graphs tab, and finding the correct data graph. Use the exact name in the Data Graph
                    API Name field.</li>

                  <li>Find the Agent Version ID in the URL. It's the information that immediately follows
                    versionID= in the URL.</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d38342e318 ">Your organization doesn't use the Get Context action, but has a custom action with
                another context source.</td>

              <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d38342e321 ">Delete the instruction using the garbage can icon and replace it with another option
                to provide customer details.</td>

              <td data-label="How" class="slds-cell-wrap" style="vertical-align:top;" headers="d38342e324 ">
                <ul>
                  <li>Create your own context action that provides information about each subscriber and
                    runs before the journey decisioning agent.</li>

                  <li>If you don't have a custom context action, add fields in the flow utterance that
                    provides context for the use case.</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

## Set Up Your Use Cases

This part of the setup provides the information that the agent uses to determine which journeys to choose from by defining overviews and outcome expectations for each journey.

1. In Setup, search for and select **Agentforce & Gen AI**.
2. Scroll to the Manage Marketing Agent Templates section. ![Setup page for managing the marketing agent templates.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mceplus_agentforce_JD_manage_templates.jpg) 
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d38342e413-option" id="d38342e417">With business units</th><td style="vertical-align:top;" headers="d38342e413-desc d38342e417">Choose the business unit to use from the drop-down list of options and follow the instructions.</td></tr><tr class=""><th style="vertical-align:top;" headers="d38342e413-option" id="d38342e426">Without business units</th><td style="vertical-align:top;" headers="d38342e413-desc d38342e426">Continue to the next step.</td></tr></tbody></table>
3. Add 3 to 5 journeys for the agent to choose from.
    1. Click **Add Use Case**.
    2. Add the name and description for your use case and select **Next**.
    3. Select which marketing experience to use.
    4. If applicable, select the business unit to use.
    5. Add an overview and expected outcome, and save your changes.

![Add the overview and expected outcome for each journey in use case setup step 3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mceplus_agentforce_JD_use_case_setup_step.jpg)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_important.png)

Important The agent uses the Overview and Expected Outcome fields to determine what the journey is about and what it hopes to achieve. For example, you want to create a journey to improve attendance for season ticket holders. For the Overview, you enter “Reach out to season ticket holders who have missed more than 5 games this year to offer a partner-sponsored event at the next game that enhances their gameday experience.” For the Outcome, you enter “Re-engage season ticket holder customers to drive a higher likelihood of future ticket purchases.”

Once this setup is complete, these items are created for you.

- A flow for decisioning
- a flow for content
- A data extension for the journey selection data
- a data extension for the content data

**Considerations**

To avoid errors, ensure these items are set up correctly.

- Verify proper access to the appropriate business units.
- Verify use cases have a unique name.
- To avoid resolution errors, verify which Unified Individual DMO API name to use if not the default.
- Verify you have a Subscriber Key, Unified Individual ID, or both.

## Set Up Your Agent Flow

Agentforce uses the flow to sort your population into the right journeys, creates the right content for each individual, and stores the data in your data extensions.

1. Create a new flow in Flow Builder.
2. Select your New Automation data source.
    
    This is akin to choosing a journey entry event. For example, choose a segment-triggered flow for a journey. For flows, use the automation event-triggered flow.
3. Click the **Add Element** icon in the flow.
4. Find the action you need in the list of options. The agent action is the API name for the [action you created](https://help.salesforce.com/s/articleView?id=ai.agent_custom_invocable_action_flow_set_up.htm&type=5&language=en_US).
5. Fill out the fields associated with your action.
    
    Refer to the Sample Input Value Text table for examples of the information to use for the input values.
6. Save the action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Sample Input Value Text">
          <caption>Sample Input Value Text</caption>
          <colgroup>
            <col style="width:24.44987775061125%">
            <col style="width:42.053789731051346%">
            <col style="width:33.49633251833741%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38342e610">Action</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38342e613">Sample utterance</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38342e616">considerations</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d38342e610 ">Journey Selection</td>

              <td data-label="Sample utterance" class="slds-cell-wrap" style="vertical-align:top;" headers="d38342e613 ">Working with usecase {usecaseId}, select the best journey for the subscriber with
                unifiedIndividualId {unifiedIndividualId}. Use individualId {individualId} only for
                retrieving personalized context.</td>

              <td data-label="considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d38342e616 ">Copy and paste this text to use for your input value for journey selection.</td>

            </tr>
            <tr class="">
              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d38342e610 ">Journey Content Creation</td>

              <td data-label="Sample utterance" class="slds-cell-wrap" style="vertical-align:top;" headers="d38342e613 ">Working with usecase {usecaseId}, create journey email content on selectedJourneyId
                {selectedJourneyId} for the subscriber with unifiedIndividualId {unifiedIndividualId}. The
                email content should consider user preferences, given that they like [enter specifics
                here]. Use individualId {individualId} only for retrieving personalized context.</td>

              <td data-label="considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d38342e616 ">
                <p>Copy and paste this text to use for your input value for content creation.</p>
                <p style="margin-bottom:0;">Replace information in the [enter specifics here] placeholder. This should be
                  information that specifically reflects the subscriber, such as liking running or hiking,
                  or they live in the Northwest US.</p>
              </td>

            </tr>
          </tbody>
        </table>

## Use Your Data in Journey Builder

Now that Agentforce has your personalized journey decisions and content created for your subscribers, you can use that information in Journey Builder.

Log into Marketing Cloud Engagement. Use the data extensions that contain your Agentforce results in the journey entry event.

Your Marketing Cloud Next setup determines how you can use the data from the data extensions. For example, if you use Automation Studio, create your automation to link the subscribers to the data you need for the journey and add them to the trigger. You can see which subscribers the agent sorted into which journeys.

If you created content using Agentforce, you can, for example, add the AMPscript to your messages to use the subject line, preheader, and body copy from the data extension.