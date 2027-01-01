---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30b8f1a5d2f93d5f3bc2c03fc50d862845ab28df1c9d16e53261fd83eff168fd
title: Create an Agent Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_agentforce_create_agent_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_create_agent_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a3737569278b2757b301cdd798044680ed31e502d69fcf318fd3a9d39848e13
description: To help your agent automatically recognize customer requests and respond with structured, data-driven suggestions, convert your prompt template into an agent action. Agent actions turn flex prompt templates into conversational building blocks that agents can invoke dynamically.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Create an Agent Action

To help your agent automatically recognize customer requests and respond with structured, data-driven suggestions, convert your prompt template into an agent action. Agent actions turn flex prompt templates into conversational building blocks that agents can invoke dynamically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30051e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30051e38 ">To create a custom agent action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30051e38 ">Manage Agentforce Service Agents AND Manage AI Agents</td>

          </tr>
        </tbody>
      </table>

For example, when you convert a flex prompt template, such as `NTO_OutdoorGearFinder`, into an agent action, you equip your agent with a dynamic tool to handle specific customer requests. If a customer asks for hiking boots, the agent identifies this intent and automatically invokes the action without human intervention. The agent then retrieves real-time data from Data 360 to generate personalized product recommendations. Instead of requiring custom code for every potential inquiry, the agent uses the defined logic and data retrieval capabilities of the template to deliver structured, data-driven responses directly within the conversation.

1. Create a custom agent action.
    
    See [Create a Custom Agent Action in the Legacy Builder](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_custom.htm&language=en_US).
    
    This example configuration shows the agent action specifications for the Northern Trail Outfitters agent.
    
     
    | Field | ACTION |
    | --- | --- |
    | Reference Action Type | Select Prompt Template. |
    | Reference Action | Select your prompt template. For example, `NTO_OutdoorGearFinder`. |
    | Agent Action Label | Keep default. |
    | Agent Action API Name | Keep default. |
2. Click **Next**.
3. Configure the action instructions based on your requirements.
    
    This example shows the agent action instructions for the Northern Trail Outfitters website.
    
    ```
    This action is used to generate personalized outdoor gear recommendations for customers 
    based on their activity interests and preferences. The action searches the Northern Trail 
    Outfitters product catalog and returns gear suggestions in JSON format for display in the 
    web component. Execute this action when customers ask for product recommendations, want to 
    see gear options, or inquire about specific outdoor activities.
    ```
4. For the **Input** parameter, set the instructions.
    
    This example shows the input instructions for the Northern Trail Outfitters website.
    
    ```
    Customer query or request for recommendations. Contains the user's input about activities, 
    preferences, or specific product types.
    ```
5. For **Prompt Response Output**, select **Show in conversation**.
6. Click **Finish**.
7. Add the action to the topic. To allow the agent to use this action when discussing outdoor gear, add it to the Outdoor Gear Recommendations topic you created earlier.
    
    See [Add an Action to a Topic in the Legacy Builder](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_add.htm&language=en_US).

#### See Also

- [_Salesforce Help:_ Agent Actions in the Legacy Builder](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_legacy.htm&language=en_US)
- [_Salesforce Help:_ Best Practices for Agent Action Instructions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_instructions.htm&language=en_US)