---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0220278d3358535f4cc7ba00822089bf971aa453bebe20feea8af79339cbfdea
title: Maintain Trust with Agentforce Actions in the Legacy Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/service_agent_secure_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.service_agent_secure_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f6370bc68b21eae8f559566951120f4b96dd4a76ac305d698d08bfffa8278aa
description: Agents connected to employee channels, such as Lightning Experience, the Salesforce mobile app, and Slack, limit access to subagents and actions by default, based on the end user's context. Agentforce Service agents connected to customer channels, such as enhanced Messaging channels and Enhanced Chat, require additional configuration to ensure secure access. As you configure your agent, it's important to think through the security and identification requirements for your use case and only grant your agents the actions and access required to complete the tasks you want them to be able to complete autonomously on behalf of your customers. For sensitive actions, we recommend building customer verification directly into the action’s flow.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Maintain Trust with Agentforce Actions in the Legacy Builder

Agents connected to employee channels, such as Lightning Experience, the Salesforce mobile app, and Slack, limit access to subagents and actions by default, based on the end user's context. Agentforce Service agents connected to customer channels, such as enhanced Messaging channels and Enhanced Chat, require additional configuration to ensure secure access. As you configure your agent, it's important to think through the security and identification requirements for your use case and only grant your agents the actions and access required to complete the tasks you want them to be able to complete autonomously on behalf of your customers. For sensitive actions, we recommend building customer verification directly into the action’s flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

You have full control over the actions that your agents can take, so you can tailor your customer experience to your needs. To enhance security and ensure that agents operate within defined boundaries, we recommend:

- Assigning agents that connect to customer channels the minimum user permissions required to do their job.
- Building identity confirmation and access control directly into the flow of sensitive actions.

Every company’s risk tolerance and security standards are unique, and there’s no one way to incorporate identity verification into your agent implementation. For instance, depending on your company policy, you might allow an Agentforce Service agent to accept order IDs conversationally and provide order statuses without requiring any formal identity verification beyond that. However, if your business requires shipping sensitive or regulated materials, you might require customers to authenticate themselves before looking up order information on their behalf. Consider your company’s risk tolerance and security standards before configuring your agent. To prevent agents from sharing data outside the intended scope, configure them with authentication and authorization in mind.

## Agentforce Actions and Security

When your agent is connected to customer channels, think of agent actions as either public or private. While Salesforce doesn’t have a specific setting to designate actions as public or private, this framework helps you conceptualize and implement your company’s security standards.

Public Actions

Public actions are actions that your company is comfortable taking on behalf of anyone, regardless of identity, without authentication. For example, the [Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_answer_questions_with_knowledge&type=5&language=en_US) action is usually considered a public action, especially if it’s grounded in public information such as return policies. Looking up an order can also be a public action if you’re comfortable doing so without securely confirming the requester's identity. In such cases, the information required to identify a specific order, such as the order ID or email address, can be passed conversationally.

Private Actions

Private actions require the requester’s identity to be confirmed according to your company’s comfort level; for example, through authentication or through the sharing of identifying information in a messaging session. Updating personal appointment information, making purchases, or requesting services on a support contract are typically examples of private actions, and we don't recommend making them public. For an Agentforce Service agent to complete a private action, the user triggering the action must be authorized to access the action, and their identity should be securely confirmed.

## Guidelines for Securely Implementing Private Actions

To enhance the security of agents connected to customer channels, it's best practice to require agents to confirm the identity of the person they’re interacting with before they take a private action on their behalf.

For particularly sensitive actions, we recommend confirming identity using techniques such as two-factor authentication, which handle the authentication process outside the scope of the conversation. Sharing identifying information within the chat isn't a secure verification method, but the approach you choose depends on your risk tolerance and security standards.

After a customer's identity has been confirmed, the identifying information can be saved in the associated [MessagingSession](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messagingsession.htm) record. Before completing any private action, the agent can reference the MessagingSession record to confirm the identity and permissions of the person it's interacting with. This process can be built directly into the flow of private actions.

When building an agent that connects to customer channels and can take private actions, it’s crucial to consider how to mitigate risk. While all use cases are different, keep these guidelines in mind.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22235e148">Guideline</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22235e151">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Guideline" class="slds-cell-wrap" style="vertical-align:top;" headers="d22235e148 ">Follow the principle of least privilege.</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d22235e151 "><a name="service_agent_secure_actions__ul_dz1_vwg_ndc"><!-- --></a>
              <ul id="service_agent_secure_actions__ul_dz1_vwg_ndc">
                <li><strong>Restrict access: </strong>Grant only the minimum necessary permissions to your
                  agent.</li>

                <li><strong>Review permissions regularly: </strong>To ensure that permissions are still
                  appropriate, conduct periodic reviews.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Guideline" class="slds-cell-wrap" style="vertical-align:top;" headers="d22235e148 ">Implement robust access controls.</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d22235e151 "><a name="service_agent_secure_actions__ul_icz_vwg_ndc"><!-- --></a>
              <ul id="service_agent_secure_actions__ul_icz_vwg_ndc">
                <li><strong>Enforce strong authentication: </strong>Implement strong authentication
                  mechanisms, such as two-factor authentication, to verify the identity of users
                  interacting with your agent.</li>

                <li><strong>Monitor access logs: </strong>To identify any suspicious activity, regularly
                  review the access logs.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Guideline" class="slds-cell-wrap" style="vertical-align:top;" headers="d22235e148 ">Design secure actions.</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d22235e151 "><a name="service_agent_secure_actions__ul_xgw_wwg_ndc"><!-- --></a>
              <ul id="service_agent_secure_actions__ul_xgw_wwg_ndc">
                <li><strong>Limit scope: </strong>Design actions to operate within specific boundaries and
                  prevent unauthorized access to sensitive data. Build confirmation of user
                  identity and permissions directly into each private action.</li>

                <li><strong>Validate input: </strong>To prevent malicious input and potential security
                  vulnerabilities, implement input validation.</li>

                <li><strong>Error handling: </strong>To prevent information disclosure and system
                  instability, implement robust error handling.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important

Organization-wide sharing defaults (OWD) determine what access users have to records they don’t own. In an agent session with an authenticated user, the session runs in the end user’s context and OWD depend on whether the user is external or internal. In an agent session with an unauthenticated user, the session runs in [the agent user’s](https://help.salesforce.com/s/articleView?id=ai.agent_user.htm&release=264.0.0&type=5 "Learn how Agentforce Service agents control data access. Set up an agent user for your Agentforce Service agent and assign permissions, so your agent has everything it needs to do its job.") context and OWD for internal users apply.

Carefully review your OWD, your agent user’s permissions, and your agent configuration to ensure the right record access for your end users and your business.

- For all agents that use the agent’s user record, we recommend using [filters](https://help.salesforce.com/s/articleView?id=ai.agent_asset_filters.htm&release=264.0.0&type=5 "Create filters for subagents and actions to make sure that your agent can use them in a conversation only when certain conditions are met. You can limit access based on any variable you specify. For agents on customer channels, we recommend using filters to require authentication for subagents and actions that perform tasks for a user.") and [variables](https://help.salesforce.com/s/articleView?id=ai.agent_variables.htm&release=264.0.0&type=5 "To improve security and ensure consistent agent behavior, use variables in filters, instructions, and as input for actions. You can use variables to control how your agent uses subagents and actions and to provide more information about a conversation.") to limit record access at the subagent and action levels. This strategy protects sensitive data regardless of your OWD.
- You can [restrict your OWD for internal users](https://help.salesforce.com/s/articleView?id=platform.admin_sharing.htm&type=5&language=en_US) to limit record access for all internal users. Then you can [create sharing rules](https://help.salesforce.com/s/articleView?id=platform.admin_sharing.htm&type=5&language=en_US) to selectively grant access, excluding the Einstein Agent User where appropriate.

## Next Steps

Learn how to build user authentication into your private agent actions, including with the Customer Verification standard subagent.

- **[Add User Identification to Agentforce Actions](https://help.salesforce.com/s/articleView?id=ai.service_agent_secure_actions_implement.htm&release=264.0.0&type=5)**  
    When configuring your agent that connects to customer channels so that it can take private actions securely, have it confirm the identity of the person it’s interacting with according to your company’s standards.
- **[Verify Customers with Standard Subagents in the Legacy Builder](https://help.salesforce.com/s/articleView?id=ai.service_agentforce_customer_verification.htm&release=264.0.0&type=5)**  
    Before an Agentforce Service agent takes a private action on a user’s behalf, Salesforce recommends verifying the identity of the person the agent is interacting with. To verify the identity of an unverified user in an agent session, configure your agent to use the Customer Verification subagent or the Service Customer Verification subagent and limit access to subagents and actions that you specify. You can require different levels of verification for different subagents and actions, based on your business’s security requirements.
- **[Example Implementation of a Secure Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_secure_actions_example.htm&release=264.0.0&type=5)**  
    The details of implementing secure Agentforce Service agents vary depending on where the agent is deployed and the surrounding user authentication policies. To get a feel for the underlying patterns, let’s look at an example.

#### See Also

- [_Trailhead_: Deploy Agent Authentication](https://trailhead.salesforce.com/content/learn/modules/agent-customization-with-apex)