---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d6b7bd925870ed1aeb21b6cf822b944d2598f9f9a01467b5cf363688037f590
title: Verify Customers with Standard Subagents in Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/service_agent_customer_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.service_agent_customer_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d999d13a08cc7b7b108bc5b9b21774c378c73643251207c2293aeca1b428d18
description: To verify the identity of an unverified user in an agent session, configure your agent to use the Customer Verification subagent or the Service Customer Verification subagent and limit access to subagents and actions that you specify. You can require different levels of verification for different subagents and actions, based on your business’s security requirements.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Verify Customers with Standard Subagents in Agentforce Builder

To verify the identity of an unverified user in an agent session, configure your agent to use the Customer Verification subagent or the Service Customer Verification subagent and limit access to subagents and actions that you specify. You can require different levels of verification for different subagents and actions, based on your business’s security requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d136513e76">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136513e79">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136513e76 ">To build and manage Service Agents:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d136513e79 ">
            <p>Manage Agentforce Service Agents AND Manage AI Agents</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Customize Application</p>
          </td>

        </tr>
      </tbody>
    </table>

These instructions walk you through how to restrict access to subagents and actions based on whether the user has successfully verified their identity based on their username and email address within an agent session. Here's what you'll do.

- Learn more about the Customer Verification subagent.
- Add the subagent to your agent and configure the Send Email with Verification Code and Verify Customer actions to work seamlessly together.
- Store one or more outputs of the Verify Customer actions in variables, which you'll use to control access to private subagents and actions.
- Create and apply a filter to restrict access to subagents that contain actions that access private customer data, based on the conditions you specify.
- Assign a variable to an action input to require a verified customer ID to execute an action.
- Test your changes in Agentforce Builder.

Keep in mind that these instructions represent one possible configuration of the Customer Verification subagent. You can customize the subagent, agent actions, filters, and variables to meet the needs of your business and use cases.

## How the Verification Subagents Work

When an unverified user triggers a subagent or action that you've configured to require user verification, the agent launches the verification subagent. You can also add instructions to the Agent Router to launch the verification subagent before the user triggers it, such as at the start of a chat session.

The subagent contains two flow-based agent actions. The first action, Send Email with Verification Code, asks the user for their username or email, and then checks against Salesforce user and contact records. It then sends an email from no-reply@salesforce.com with a one-time passcode (OTP), which remains valid for five minutes. It then prompts the user to check their email and provide the code.

When the user provides a code, it triggers the second agent action, Verify Customer. This action checks whether the user-provided code matches the generated verification code within the valid window. If the codes match, the Verified output is set to true and the Customer ID output contains the verified user or contact ID. The agent sends a confirmation message and resumes handling the user’s question or request.

If the codes don’t match, the agent prompts the user to re-enter the code. After three failed attempts, the agent restarts the verification process by asking the user for their username or email.

## Add a Verification Subagent to Your Agent

To get started, add a verification standard subagent to a service agent connected to customer channels.

In some agent templates, a verification subagent is included with your agent out of the box. If that's true for your template, you can skip this step.

1. In Agentforce Studio, open the service agent you want to add verification to.
2. If your agent is active, [deactivate it](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5 "Activate your agent to make it available to your customers or employees. When an agent is deployed to one or more channels, including the Agentforce panel, activating the agent makes it immediately available to your users.").
3. On the **Explorer** panel, click the plus icon and then click click **Add from Asset Library**.
4. Select the **Customer Verification** subagent and then click **Add to Agent**.
5. Test your agent by clicking **Preview** and asking it a question that requires verification, such as “What’s the status of my order?”
6. When you’re satisfied with your results, [activate your agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5 "Activate your agent to make it available to your customers or employees. When an agent is deployed to one or more channels, including the Agentforce panel, activating the agent makes it immediately available to your users.").

## Assign the Outputs of Send Email with Verification Code to the Inputs of Verify Customer

Next, configure the actions in your verification subagent to work seamlessly together.

In some agent templates, the Send Email Verification Code action outputs are already mapped to variables and assigned to the Verify Customer action inputs. If that’s true for your template, you can skip this step.

1. Store the values of the outputs of the Send Email with Verification Code action in custom variables.
    1. In the Explorer panel, select **Service Customer Verification** in the Subagents section.
    2. On the Canvas, in the Actions Available for Reasoning section and expand the **Send Email with Verification Code** action.
    3. ![Expanded Send Email with Verification Code action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_verify_customer_1.png)
        1. Next to the Customer Type action output, click Not assigned and then select Create a variable.
        2. In the Create Custom Variable window, enter `customerType` for the name and API name and `string` for the data type.
        3. Save your changes.
        4. Repeat this process for the Customer ID and Authentication Key outputs. Don't store the output of Customer ID in the Verified Customer ID system variable. Instead, create a custom variable. Verified Customer ID is intended for use only after the verification process is completed.
2. Assign your new variables to the corresponding inputs of the Verify Customer action.
    1. On the Canvas, expand the Verify Customer action.
    2. Next to the Customer Type action input, click **Agent Populated** and then select the variable that you created.
    3. Save your changes.
    4. Repeat this process for the Customer ID and Authentication Key inputs, with the variables you created to store the corresponding outputs from the Send Email with Verification Code action.

## Map Verify Customer Action Outputs to Variables

Store the values of the Verified and Customer ID outputs to variables, so you can use them in filter conditions and as input for actions that you only want the agent to take on behalf of verified users.

1. In the Explorer panel, select **Service Customer Verification** from the Subagents section.
2. On the Canvas, from the Actions Available for Reasoning section, and expand Verify Customer action.
3. Next to the Verified action output, click **Not assigned** and then select **Create a variable**.
4. In the Create Custom Variable window, enter `isVerified` for the name and `Boolean` for the data type.
5. Save your changes.
6. Next to the Customer ID action output click **Not assigned** and then select **Verified Customer ID**. In some agent templates, the Verified Customer ID is available out of the box as a system variable. If the Verified Customer ID variable doesn’t exist for your template, [create it as a custom variable](https://help.salesforce.com/s/articleView?id=ai.agent_variables_create.htm&release=264.0.0&type=5 "Control how an agent uses subagents and actions by mapping an action output to a custom variable. For example, when you assign a variable to an action input, your agent can use only the assigned variable to fill the value of the input."). Leave the Allow value to be set by API setting disabled.
7. Save your changes.

## Create and Apply a Filter for Subagents

Create a filter with the Is Verified and Verified Customer ID variables to make subagents containing private actions available only to verified users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Only one filter can be applied to each action, but you can add as many conditions as you want.

1. In the Explorer panel, select **Agent Router** from the Subagents section.
2. On the Canvas, in the Actions Available for Reasoning section, place your cursor after the subagent you want to add a filter to.
3. From the Add to block menu, click **Add filter**.
4. Specify a variable, an operator, and a value. The condition you set must be met for the agent to run the action. Your filter is applied to this action in this agent only.
5. (Optional) To add an additional condition, place your cursor after the value. From the Add to block shortcut, select And or Or, and then specify another variable, operator, and value.

## Create and Apply a Filter for Actions

For additional security, add the Verified Customer ID variable as an input for actions that you only want the agent to take on behalf of verified users. The agent can only run the action when the Verified Customer ID variable is filled. You can also use the value of the Verified Customer ID value in the logic of your action.

1. In the Explorer panel, select the subagent containing actions you want to filter.
2. On the Canvas, in the Actions Available for Reasoning section, place your cursor after the action you want to add a filter to.
3. From the Add to block menu, click **Add filter**.
4. Specify a variable, an operator, and a value. The condition you set must be met for the agent to run the action. Your filter is applied to this action in this agent only.
5. (Optional) To add an additional condition, place your cursor after the value. From the Add to block shortcut, select And or Or, and then specify another variable, operator, and value.

Repeat this process for each action that you want to require a verified customer ID.

## Test Your Changes

Use the preview conversation and preview conditions to verify your changes in Agentforce Builder. Your agent operates in the same Agent User context in the preview conversation as it does when deployed in messaging channels.

1. From the conversation preview panel, click **Preview Settings**, then click **Context Variables** to view preview conditions.
2. Specify a specific end user ID and save your changes.
3. To apply your changes, restart your preview conversation.
4. Start a conversation that you expect to trigger a subagent or action that you’ve configured to work with the Customer Verification subagent. For example, ask your agent for a refund.
5. When the agent asks you for an email address, provide one. You don’t have to check this email to complete the test.
6. When the agent sends the email, check the plan canvas and copy the OTP. Then send it to the agent.

If the verification was successful, the agent sends a message to confirm that you’re verified. Then you continue to execute the original subagent you triggered.

If your agent doesn’t perform as expected, review the variables and filters you’ve created and the subagents and actions you’ve applied them to. You may need to adjust your subagent instructions to help your agent understand when to use the Customer Verification subagent.

When you’re satisfied with your results, [activate your agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5 "Activate your agent to make it available to your customers or employees. When an agent is deployed to one or more channels, including the Agentforce panel, activating the agent makes it immediately available to your users.").

## Further Customizations

Make changes to your verification subagent to ensure it meets your business’s use cases and security requirements.

By default, your verification subagent uses either user or customer IDs and email. However, you can edit the underlying flows associated with either action to modify the identification required or how the OTP is sent. To modify the agent actions, [create custom actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_custom.htm&release=264.0.0&type=5 "With custom actions, you can extend your agent with Salesforce functionality so that it’s ready to assist users with tasks specific to your business. Build custom actions using Apex, flows, prompt templates, and API integrations.") based on the same flows.

You can add additional actions to your verification subagent. Limit the scope of the actions that you use for verification such that each action completes a modular step of the process. Agent actions with outputs that sit empty can cause errors, because the agent attempts to fill the output before a process is complete.