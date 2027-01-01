---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbcf91099e59bebba659e35e6a4d99b89e81101a675ce89c5f5e3379c0197c10
title: Set Up Agentforce Orchestrator Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/set_up_agentforce_orchestrator_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.set_up_agentforce_orchestrator_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 165d4429356b9c7ad77061a698e61774068fa947c3ba17ea740fddc9770128e1
description: Define how your Agentforce Orchestrator interacts with users by configuring greeting behaviors and linking Data Cloud personalization signals. This configuration serves as the engine that coordinates the conversational features of your Experience Cloud site.
products:
  - Experiences
release: "264"
---
# Set Up Agentforce Orchestrator Configurations

Define how your Agentforce Orchestrator interacts with users by configuring greeting behaviors and linking Data Cloud personalization signals. This configuration serves as the engine that coordinates the conversational features of your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Enterprise and Unlimited editions for an additional cost. To purchase, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura Experience Cloud sites that use Build Your Own Template</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: LWR Experience Cloud sites that use Build Your Own Template</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79770e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79770e66 ">Turn on Agentforce Orchestrator</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79770e66 ">
              <ul>
                <li>Customize Application</li>

              </ul>
              <ul>
                <li>Create and Set Up Experiences </li>

              </ul>
              <ul>
                <li>Manage Agentforce Agents</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Setting up the configuration is the first step in establishing the front door for your Experience Cloud site. This configuration determines how the agent greets your users and which data graphs it uses for personalization.

1. From Setup, enter Agentforce Orchestrator in the Quick Find box, and then select **Agentforce Orchestrator**.
2. Select **New**.
3. Enter a descriptive Configuration Name and description.
4. From the Agentforce Orchestrator Type list, select **Self-Service**.
5. In the Greeting Settings section, Configure the Greeting Settings.
    1. Greeting Prompt Lookup: Select a prompt template to generate AI greetings. You can use the [standard prompt template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_standard_prompt_templates.htm&language=en_US&type=5) reference to clone and customize a template.
    2. Greeting Profile Data Graph: Select the Data Cloud Data Graph that provides the user context.
6. In the Recommendation Settings section, select the Personalization Point you defined in Setup. This determines the logical placement for both personalized greetings and Suggestion Themes.
7. In the Tool Settings section, select the **Agentforce Service Agent** as the agent tool and add the appropriate topics to enable functional reasoning.
8. Select the Network ID associated with your Experience Cloud site, and select the Search Config ID created during the Smart Search Assistance Sub-Agent setup that contains your Enterprise Knowledge Harmonized Data Model Objects.
9. Save your changes.