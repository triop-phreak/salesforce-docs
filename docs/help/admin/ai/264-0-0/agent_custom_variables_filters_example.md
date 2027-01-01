---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f30979dd6e0a1507443806dc2f5a05474cdc435ae19c4ed652dff596a3af6ab1
title: "Example: Improve Your Agent's Memory with Filters and Variables"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_custom_variables_filters_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_custom_variables_filters_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3b975440e851aee838efa33fd4b2c70b7fe73e81824a079155eafa32f7db239
description: Help your agent resolve common troubleshooting inquiries effectively with variables and filters. In this example, you create a variable that stores troubleshooting steps related to login issues and filters that control which actions the agent can use. The agent stores all of the troubleshooting steps in the variable. Then, it guides the customer through the troubleshooting process by delivering the most relevant step based on the conversation context.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Example: Improve Your Agent's Memory with Filters and Variables

Help your agent resolve common troubleshooting inquiries effectively with variables and filters. In this example, you create a variable that stores troubleshooting steps related to login issues and filters that control which actions the agent can use. The agent stores all of the troubleshooting steps in the variable. Then, it guides the customer through the troubleshooting process by delivering the most relevant step based on the conversation context.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d174487e80">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d174487e80 ">To create and manage agents in Agentforce Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d174487e80 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d174487e80 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d174487e80 ">Prompt Template Manager permission set</td>

          </tr>
        </tbody>
      </table>

- [Create an agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create.htm&release=264.0.0&type=5 "Create intelligent, trusted, and customizable agents for your customers and employees."). If your agent is active, [deactivate it](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5 "Activate your agent to make it available to your customers or employees. When an agent is deployed to one or more channels, including the Agentforce panel, activating the agent makes it immediately available to your users."). For the best results, use an Agentforce Employee agent.
- If you haven’t worked in Prompt Builder, see [Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_intro.htm&language=en_US&type=5).

Guide users through troubleshooting processes, step-by-step. In this example, the Get Troubleshooting Steps action retrieves login issue troubleshooting steps and stores them in the Troubleshooting Steps variable. Then, the Troubleshooting Step By Step action helps the agent deliver these steps incrementally based on the customer's responses. The No Steps and Yes Steps filters make sure that the agent can only use the actions when the Troubleshooting Steps variable meets specific conditions.

This example uses generative AI in prompt executions and uses Data Cloud to ingest, store, and process data. Use of agents impacts your credit consumption of several usage types. Work with your Salesforce account team to confirm license availability and plan credit usage.

#### See Also

- [_Agentforce Developer Guide_: Send Agent Variables with the Agent API](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-variables.html)

## Create Prompt Templates

Create two flex prompt templates. The first gives the agent a list of troubleshooting steps, and the second tells the agent to store the remaining steps only. Later, you create custom agent actions that reference these prompt templates.

To learn more about free text merge fields and flex prompt templates, see [Add Free Text Inputs to a Flex Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_add_free_text_input_flex.htm&type=5&language=en_US).

1. For the first flex prompt template, enter the name `Get Troubleshooting Steps`. Then, enter this text in the Prompt section and replace the {!$Input:AllTroubleshootingSteps} placeholder with a free text merge field. When you're ready, save and activate the prompt template.
    
    ```
    Below is the complete list of all troubleshooting steps. Use the list to populate {!$Input:AllTroubleshootingSteps}. Use the complete list one time only at the beginning of the conversation. Only use information from the complete list of troubleshooting steps.
    
    ###
    Complete list of troubleshooting steps:
    1. Before you attempt any other troubleshooting, confirm that you have entered your username and password correctly and with no typos. Many login issues are caused when there is a typo in your username or password. Passwords are case sensitive and must be at least 8 characters in length.
    2.  If you don't know your password, reset your password. You will be prompted to answer your security question, and once you enter correctly, you will be emailed a link that can be used to set up a new password.
    3. Make sure that your browser does not block cookies. If your browser allows cookies but you still can't log in, clear your cache and cookies before trying again.
    4. If you still can't log in after trying the above steps, reach out to your System Administrator for assistance.
    ###
    ```
2. For the second flex prompt template, enter the name `Troubleshooting Step By Step`. Then, enter this text in the Prompt section. Replace the {!$Input:TroubleshootingSteps} and {!$Input:UserInput} placeholders with free text merge fields. When you're ready, save and activate the prompt template.
    
    ```
    
    You are a service agent. You are in the middle of solving an issue for a customer and have the following steps to follow to solve the issue: {!$Input:TroubleshootingSteps}. You are only allowed to give one step at a time from this sequence of steps the one that is the most suitable to address this question from the customer: {!$Input:UserInput}. Only respond to the user with the most suitable step.
    ```

## Create Custom Agent Actions

Create two custom agent actions that help the agent store troubleshooting steps in the Troubleshooting Steps variable and send relevant steps to the end user.

To learn more about custom agent actions, see [Create a Custom Agent Action](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_custom.htm&release=264.0.0&type=5 "With custom actions, you can extend your agent with Salesforce functionality so that it’s ready to assist users with tasks specific to your business. Build custom actions using Apex, flows, prompt templates, and API integrations.").

1. On the Agentforce Assets Setup page, select the **Actions** tab. Then, to create a custom action, click **New Agent Action**.
2. For the first action, enter these properties.
    1. Reference Action Type: Select **Prompt Template**
    2. Reference Action: Select **Get Troubleshooting Steps**
    3. Agent Action Instructions: Retrieves all the troubleshooting steps for the troubleshooting guide.
    4. Loading Details: Finding troubleshooting steps
    5. AllTroubleshootingSteps input instructions: An ordered list of all the troubleshooting steps.
3. For the second action, enter these properties.
    1. Reference Action Type: Select **Prompt Template**
    2. Reference Action: Select **Troubleshoot Step By Step**
    3. Agent Action Instructions: You are in the middle of solving an issue for a customer and have the following steps to follow to solve the issue: TroubleshootingSteps. You are only allowed to give one step at a time from this sequence of steps the one that is the most suitable to address this question from the customer: UserInput. Only respond to the user with the most suitable step.
    4. Loading Details: Getting the next step
    5. UserInput input instructions: A string provided by the user with a question or issue that needs to be solved. Select **Require input**.
    6. TroubleshootingSteps output instructions: An ordered list of the remaining troubleshooting steps. Select **Show in conversation**.

## Create a Custom Agent Subagent

Create a custom agent subagent that helps the agent use the Get Troubleshooting Steps and Troubleshoot Step By Step actions to address troubleshooting inquiries.

To learn more about custom agent subagents, see [Create a Custom Subagent in the Legacy Builder](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_add_custom.htm&release=264.0.0&type=5 "Create a custom subagent to specify the actions and instructions an agent needs to meet your users’ particular business needs.").

1. From the Agentforce Agents Setup page, open your agent in Agentforce Builder.
2. On the Subagents tab, Create a custom agent subagent with these properties. Later, you create the variable that the subagent instructions mention.
    1. Name: Troubleshooting Inquiries
    2. Classification Description: This subagent initiates a step-by-step troubleshooting process when a customer describes a technical issue, an error, or a problem that needs to be fixed.
    3. Scope: Your job is only to guide a user through a multi-step troubleshooting process by first retrieving a complete set of instructions and then providing them one step at a time. You must manage the conversation over multiple turns based on user feedback after each step. Do not address issues outside of the documented troubleshooting procedures.
    4. Instructions:
        
        Use the Get\_Troubleshooting\_Steps action to retrieve the complete troubleshooting guide and populate the TroubleshootingSteps variable. Use this action one time only at the beginning of the conversation.
        
        After using the Get\_Troubleshooting\_Steps action, use the Troubleshoot\_Step\_By\_Step action to get the first step. Then instruct the user to perform the step and report back on the result. For example: "Okay, let's start with the first step: \[Insert first step here\]."
        
        For each subsequent reply from the user, refer to the Troubleshooting\_Steps variable. Present the next step to the user.
        
        Continue the loop until the user confirms the issue is resolved or the Troubleshoot\_Step\_By\_Step action indicates there are no more steps.
    5. Include the Get Troubleshooting Steps and Troubleshoot Step By Step agent actions in the subagent.

## Create a Custom Variable

Create a custom variable that stores the troubleshooting steps. With variables, an agent can store and reuse specific information throughout a conversation. In this example, a variable stores the output of the Get Troubleshooting Steps action.

To learn more about custom variables, see [Create a Custom Variable for Your Agent in the Legacy Builder](https://help.salesforce.com/s/articleView?id=ai.agent_variables_create.htm&release=264.0.0&type=5 "Control how an agent uses subagents and actions by mapping an action output to a custom variable. For example, when you assign a variable to an action input, your agent can use only the assigned variable to fill the value of the input.").

1. From the Agentforce Agents Setup page, open your agent in Agentforce Builder.
2. On the Subagents panel, select the **Troubleshooting Inquiries** subagent and then click the **This Subagent's Actions** tab.
3. Select the **Get Troubleshooting Steps** action. Then, map the Prompt Response action output to a new custom variable.
4. For the name of the variable, enter Troubleshooting Steps. Select **Allow LLM to use value** and then save the variable.
    
    ![The New Custom Variable modal with the name set to Troubleshooting Steps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_custom_variables_filters_example_custom_var.png)

To use variables from the API, see [Send Agent Variables with the Agent API](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-variables.html).

## Create and Add Action Filters

Create two filters that tell the agent when to use the actions that you created. Unlike subagent or action instructions, filters are deterministic and applied consistently across agent conversations. In this example, the filters ensure that an action runs only when the Troubleshooting Steps variable meets the specified conditions.

To learn more about filters, see [Create a Filter to Control Access to Subagents and Actions in the Legacy Builder](https://help.salesforce.com/s/articleView?id=ai.agent_asset_filters.htm&release=264.0.0&type=5 "Create filters for subagents and actions to make sure that your agent can use them in a conversation only when certain conditions are met. You can limit access based on any variable you specify. For agents on customer channels, we recommend using filters to require authentication for subagents and actions that perform tasks for a user.").

1. From the Agentforce Agents Setup page, open your agent in Agentforce Builder.
2. On the Context panel, select the **Filters** tab. To create a filter, click **New**.
3. For the first filter, enter the name No Steps. For the conditions, check that the Troubleshooting Steps variable is empty.
    
    ![The New Filter modal showing the Troubleshooting Steps resource set to the Is Empty operator](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_custom_variables_filters_example_no_steps.png)
4. For the second filter, enter the name Yes Steps. For the conditions, check that Troubleshooting Steps variable is not empty.
    
    ![The New Filter modal showing the Troubleshooting Steps resource set to the Is Not Empty operator](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_custom_variables_filters_example_yes_steps.png)
5. Select the **Subagents** panel. On the This Subagent's Actions tab of the Troubleshooting Inquiries subagent, select the **Get Troubleshooting Steps** action. On the action’s details panel, click ![Filter icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_filter_icon.png) and then select the **No Steps** filter.
6. On the This Subagent's Actions tab of the Troubleshooting Inquiries subagent, select the **Troubleshooting Step By Step** action. On the action’s details panel, click ![Filter icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_filter_icon.png) and then select the **Yes Steps** filter.

To test your agent, refresh the preview conversation, and then ask the agent for troubleshooting assistance. The agent uses the variable and filters to send the most relevant troubleshooting steps only.

A sample preview conversation with an Agentforce Employee agent:

![A conversation between a user and an agent about troubleshooting login issues in the preview conversation panel in Agentforce Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_custom_variables_filters_example_conversation.png)