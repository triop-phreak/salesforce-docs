---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87d2e699c728e58ee5f4d009e67cf95ac3d75804814d23e853e852cc1edb4e53
title: Service Assistant Agent Migration FAQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_faq_nga.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_faq_nga.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdd3caf8b55085d7777f7a1be4215045ec9bdcb934383ddc1b886abadae7a7a6
description: Get answers to common questions about who needs to migrate Service Assistant agents, what the migration tool changes, and how to test and activate migrated agents. Migration is available starting December 2, 2026.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Service Assistant Agent Migration FAQ

Get answers to common questions about who needs to migrate Service Assistant agents, what the migration tool changes, and how to test and activate migrated agents. Migration is available starting December 2, 2026.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- [Migration Overview](https://help.salesforce.com/s/articleView?id=service.sp_faq_nga.htm&release=264.0.0&type=5)
- [General Migration Details](https://help.salesforce.com/s/articleView?id=service.sp_faq_nga.htm&release=264.0.0&type=5)
- [Migrating Your Agent](https://help.salesforce.com/s/articleView?id=service.sp_faq_nga.htm&release=264.0.0&type=5)
- [Migrating Multiple Agents](https://help.salesforce.com/s/articleView?id=service.sp_faq_nga.htm&release=264.0.0&type=5)
- [Testing and Optimizing Migrated Agents](https://help.salesforce.com/s/articleView?id=service.sp_faq_nga.htm&release=264.0.0&type=5)

## Migration Overview

Find out who needs to migrate, what the migration tool does, and what the migration process looks like.

**Who needs to migrate, and is migration required?**

Migration is required if you have an active Service Assistant implementation for case, messaging, or voice in production or in a sandbox as of December 2, 2026. Starting December 2, 2026, you build and manage all Service Assistant agents in the new Agentforce Builder.

If you don't have any Service Assistant agents in a sandbox or in production, build your agents in the new Agentforce Builder starting December 2, 2026.

While you migrate, the default agents that you set for case, messaging, and voice remain active and in use. The migration tool creates only a new, inactive version of each agent. Your existing default agents stay unchanged, and you can continue to open and edit them in the legacy builder.

**How do I migrate my agent, and what is migrated?**

Use the general Agentforce migration tool to convert your legacy Service Assistant agents into agents in the new builder. To run the tool, see [Upgrade an Agent from the Legacy Builder to the New Builder](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create_upgrade.htm&type=5&language=en_US).

The migration tool:

- Moves your instructions into Agent Script. Each subagent's instructions become one block of text, and the text stays as you wrote it. Your legacy scope becomes the first paragraph of the block. After migration, add conditions, variables, and actions.
- Moves your assigned actions to the new agent without modifying them.
- Creates a default agent router that sends each request to the right subagent. Don't modify the default router instructions, description, or reasoning instructions. The tool sets the router's model to HyperClassifier, which can't be used, so change the router's model after you migrate. For details, see "Why does my migrated agent send requests to the wrong subagent?"
- Provides a checklist of items that need your input.
- Provides access to Agentforce Optimizer to help tailor and improve your agent's script.

Your existing agents can be active or inactive when you migrate. If an active agent is set as the default for case, messaging, or voice, it stays active and in use while you migrate. Migration doesn't change it, and any active plans and configurations aren't affected.

## General Migration Details

Get answers about timing, production agents, plan types, pricing, templates, and languages during migration.

**Can I still access my legacy agents while migrating?**

Yes. You can continue to access, modify, and use your legacy agents in the legacy builder. The existing versions of the default agents that you set for case, messaging, and voice stay in place, and migration doesn't disable them.

**Can I still create agents in the legacy builder?**

Starting December 2, 2026, you can't create new agents in the legacy builder. This restriction is on by default. You can still create new versions of your existing legacy agents. Agents that are in use, because they're set as the default agent or used in an assignment flow, keep running. To build a new Service Assistant agent, use the Service Assistant template in the new builder.

**When do I need to complete migration?**

There's no set date for when your legacy agents become unsupported. We'll notify you ahead of a planned disablement date. However, we recommend that you start migrating your agents as soon as possible.

**What happens to my production agents while I migrate?**

Your current agents that are set as the default agents for case, messaging, and voice on the Service Assistant setup page continue to operate as normal. Migration doesn't change your configurations or interrupt ongoing service plans.

Migration creates only a new, inactive version of the agent in the new Agentforce Builder. You can configure the new version without disrupting your production agents. Activating the migrated version deactivates the version that was active.

**How long does migration take?**

The total time depends on how many agents, subagents, and actions you have. Most of your time goes to configuring your instructions for Agent Script and checking that your actions are set up.

We recommend that you start as soon as possible so that you have plenty of time to configure and test your agents.

**Which plan types are supported for migration?**

Migration supports dynamic plans and guidance plans.

Guidance plans apply only to case and don't support Agent Script logic. You keep your subagent instructions as plain text. Conditions, variables, and actions that you add to the script don't apply to guidance plans. Guidance plans never reference the actions that you add to a subagent in their plan steps. Reps can ask for those actions on demand in the agent chat. Quick actions appear as buttons in plan steps, and reps use them to run an action.

In Agentforce Builder, we provide a custom Quick Actions section. Use it to add and configure the quick actions for each subagent. Quick actions from the legacy builder migrate unchanged. Re-assign each one to its subagent.

The guidelines and setup steps for quick actions in guidance plans don't change. See [Grounding with Quick Actions](https://help.salesforce.com/s/articleView?id=service.sp_qa.htm&type=5&language=en_US) and [Set Up Quick Actions](https://help.salesforce.com/s/articleView?id=service.sp_qa_setup.htm&type=5&language=en_US).

**Does anything change for service reps?**

No. Only where you build and manage your Service Assistant agent changes. The Service Assistant component and user interface on case, messaging, and voice record pages stay the same, and Service Assistant works the same way for reps.

**Do my settings on the Service Assistant setup page change?**

No. Your settings on the Service Assistant setup page stay the same, including your default agent selections.

**Is there a Service Assistant agent template?**

Yes. To build a new Service Assistant agent, use the Service Assistant template in Agentforce Builder. The template includes an agent user, variables, agent-level system instructions, an agent router, and a default model. The agent-level system instructions are the main instructions that Service Assistant gets each time it builds a plan, and they apply to every subagent. The agent router has its own separate instructions. Service Assistant uses its own prebuilt logic for record resolution, using the instructions at the agent level and in the agent router. You can change the agent's default model and the router's model separately if you want to. The template doesn't include subagents, actions, or knowledge grounding, so you add those yourself. To convert agents that you built in the legacy builder, use the migration tool. Find more details in [Service Assistant Agent Template](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&type=5&language=en_US).

**Does Service Assistant in the new builder change pricing or required licenses?**

No. You don't need a new license, and pricing doesn't change when you build agents in the new builder.

**Does Service Assistant support multiple languages and translation in the new builder?**

Yes. Service Assistant supports translating dynamic plans in the new builder.

Service Assistant shows a dynamic plan in the language of the user who starts the plan. If that language isn't one of the agent's Allowed Languages, Service Assistant uses the agent's Default Language. You set both in the Language Settings section of Agentforce Builder.

The language changes only when a service rep sends a message in the agent chat. A rep who joins later doesn't change it. The plan summary always shows in English.

Agentforce Builder lists only parent languages, such as French. When you choose a parent language, Service Assistant supports its regional variants, such as French (Canada). Adaptive Language Mode (Beta) isn't supported for Service Assistant.

To translate dynamic plans, add a language parameter to your agent's Agent Script. See [Set Up Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation_setup.htm&type=5&language=en_US) and [Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation.htm&type=5&language=en_US).

## Migrating Your Agent

Learn how migration affects your instructions, actions, knowledge grounding, and variables, and how to prepare your agent.

**How should I prepare my instructions before I migrate?**

The guidelines for subagents and instructions are the same in the new builder as in the legacy builder, and migration moves your instructions as they are. Audit each subagent. Make sure it's specific to one issue type and outlines your policy or process for the issue. Remove duplicates, resolve conflicting information, and update outdated guidance. Check that your scope is the first paragraph of the instructions. Confirm that each action your instructions mention still works and that the ServicePlanner User has access to what it needs.

Also, get familiar with Agent Script. With Agent Script, you have more control over when steps run, in what order, and what happens based on the result. See [Explore Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_tour.htm&type=5&language=en_US), [Agent Script](https://help.salesforce.com/s/articleView?id=ai.agent_script.htm&type=5&language=en_US), [Planning and Designing for Agent Script](https://help.salesforce.com/s/articleView?id=ai.agent_migrate_plan_design.htm&type=5&language=en_US), and [An Agentforce Guide to Context Engineering](https://help.salesforce.com/s/articleView?id=ai.agent_context_engineering.htm&type=5&language=en_US).

**What happens to my subagent instructions when I migrate?**

The migration tool moves the instructions in each subagent into a single block of text in Agent Script. It doesn't convert your instructions into full Agent Script, so they don't include conditions, variables, or action formatting.

**Do the guidelines for Service Assistant instructions change?**

No. Keep each subagent specific to an issue type and tailored to your team's processes and practices, with one piece of information per instruction. Our existing guidelines and best practices still apply.

What is new is that, in dynamic plans, you can use Agent Script to add conditions, variables, and actions. These set which steps always run, in what order, and what happens based on the result.

**What does migration add to my agent?**

Migration adds standard and custom variables to each Service Assistant agent. The variables pass plan-specific context to your agent. Service Assistant also applies built-in guardrails behind the scenes to stay focused on issue resolution. They don't appear as subagents in Agentforce Builder, and you can't edit them.

The variables control how Service Assistant reasons and processes plans, so changing them is a customization. If you change them, you're responsible for testing and validating your changes. We don't provide assistance or recommendations for evaluating or testing those changes.

Find more details about the variables, instructions, and router that come with the template in [Service Assistant Agent Template](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&type=5&language=en_US).

Standard variables

- **currentRecordId**: Stores the ID of the record that the rep has open. The agent uses it when a request refers to "this record" or "the current record."
- **VerifiedCustomerId**: Stores the ID of the verified customer.
- **ContactId**: Stores the contact for the messaging end user. Also called MessagingEndUser ContactId.
- **EndUserId**: Stores the ID of the messaging end user. Also called MessagingEndUser Id.
- **EndUserLanguage**: Stores the language of the messaging end user. Also called MessagingSession EndUserLanguage.
- **RoutableId**: Stores the ID of the messaging session. Also called MessagingSession Id.

Custom variables

- **SRA\_systemInstructions**: Loads the instructions that guide how the agent reasons and responds to help service reps resolve customer issues.
- **SRA\_runtimeGroundingData**: Loads the record data that the agent uses as context to create each response. For cases, the record data includes the subject and description by default. For messaging sessions and voice calls, the record data includes the live transcripts by default.
- **SRA\_runtimeRelatedRecordContext**: Loads the related record data that the agent uses as context for each response for a messaging session or voice call. Data includes the fields and objects set in the customizable prompt templates and flows for each object.
- **SRA\_runtimeContextEntity**: Loads the record type where the agent is running: Case, MessagingSession, or VoiceCall.
- **SRA\_runtimeKnowledgeChunk**: Loads the knowledge content that Service Assistant uses as context to create each response. The grounding data, conversation history, and plan progress determine what content is retrieved.
- **SRA\_runtimeConversationHistory**: Loads the Agent Chat conversation history that the agent uses as context for each response.
- **BackendEventMessagePrefix**: Checks for record updates while Service Assistant waits for a rep to complete a step or confirm an action.
- **Adaptive\_ConversationHistory**: Loads the conversation history when the record page opens and a plan starts. This includes any chat messages sent before the plan started. Service Assistant uses the conversation history as context for each response.

**Why does my migrated agent send requests to the wrong subagent?**

The migration tool sets the agent router's model to HyperClassifier, which can't be used. If you keep HyperClassifier, the router can send requests to the wrong subagent. To fix this, change the router's model to any model other than HyperClassifier. We recommend GPT 5.5, which is the router model that agents created from the template use.

Changing the router's model doesn't change the agent's default model, GPT 5.6 Luna. Don't modify the router's instructions, description, or reasoning instructions. Find more details about the router and the models in [Service Assistant Agent Template](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&release=264.0.0&type=5 "The Service Assistant agent template comes with preconfigured components that Service Assistant uses to process case, messaging, and voice records.").

**What happens to my actions when I migrate?**

Your actions migrate as is and appear in the Actions section of the new builder without any modifications. The migration tool doesn't modify your actions or create any new actions.

If your legacy instructions directly reference an action name, it stays in the instructions as plain text after migration. Confirm that each action that your instructions mention appears in the subagent's Actions section.

**What happens to my knowledge grounding configuration when I migrate?**

Your data library stays attached to your agent when you migrate. Your configuration doesn't change, and the agent keeps its knowledge grounding permissions.

Service Assistant supports all Agentforce Data Library types, and the Knowledge data type is the standard data type. You can attach only one data library to the agent at a time, and that library can be only one type. This limit doesn't apply to libraries that you add to subagents.

However, you can now add knowledge actions to subagents by using a retriever that sets filtering logic to scope the subagent to specific knowledge articles. Each knowledge action supports one retriever. Add multiple knowledge actions to a subagent to search multiple sources. You can also add a library, either Data Library Express (Beta) or Data Library, directly to a subagent. You can add as many as you need.

For example, a refund subagent has a knowledge action that searches your refund policies, and an account subagent has a knowledge action that searches your account articles. Service Assistant automatically retrieves knowledge from all your knowledge sources at each step.

**Do I still need the General CRM and General FAQ subagents?**

No. In the legacy builder, you had to add the General CRM subagent, the General FAQ subagent, or both to your agent to use the agent chat. In the new Agentforce Builder, the agent chat is built in, so Service Assistant agents don't require these subagents.

If your agent already has them, you can keep them or remove them. Keeping them doesn't cause any problems.

**What happens to my legacy agents after I migrate and activate the new agent?**

All legacy agents remain accessible in the legacy builder after migration. Continue to open and edit them in the legacy builder.

## Migrating Multiple Agents

Learn how to order, test, and activate your agents, and how migration affects your assignment flow. This section applies only to customers who use more than one agent per object. See [Multiple Agents in Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&type=5&language=en_US).

**How does migration affect my assignment flow if I use multiple agents?**

It doesn't. Your assignment flow references each agent by its API name, not by a version. The migrated version keeps the agent's API name, so the flow keeps working with no changes. During migration, the agents in your flow stay active and the migrated versions stay inactive. When you activate a migrated version, the flow automatically selects it.

**Which agents do I migrate first?**

Start with the agents in your assignment flow. List each agent included in your flow, plus the default agent.

Then migrate first the agents that are least complex, with only a few subagents and few actions. Start with one agent per channel, so you learn what to fix before you repeat the work.

**How do I test multiple agents?**

Test each migrated agent on its own in Preview in Agentforce Builder. Enter utterances that match the records that your flow sends to that agent. Migrated versions are inactive, so they can't receive live records until you activate them.

**Do I activate my agents one at a time?**

No. Activate all the agents in your flow at the same time. If you activate only some, your flow assigns some records to migrated agents and others to legacy agents, and your test results are mixed. When you activate them together, an agent that you created in the new builder handles every record that you test. Activating a migrated version deactivates the older version of the same agent.

**How do I test routing after I activate?**

Test with a record for each scenario that your flow covers. Confirm that the flow assigns each record to the right agent.

## Testing and Optimizing Migrated Agents

Test migrated agents in Agentforce Builder and on live records, and learn which optimization and analytics tools are available.

**How do I test agents in the new builder?**

You test manually in two phases. First, simulate your workflow in Preview in Agentforce Builder. Then activate the migrated version and test on live records, such as cases, messaging sessions, and voice calls.

**Can I test using Preview?**

Yes. Preview runs your agent as a standalone agent, without Service Assistant's built-in reasoning and logic. It doesn't run on a record or generate a service plan, so use it to test the part that you control: how each subagent follows your instructions and Agent Script. Use Simulate mode, because you test with real records after you activate the migrated version.

Write your own test scenarios based on your subagents. A scenario is a realistic issue that a customer brings to a subagent. In Preview, act as the customer and enter the messages that they would send. Then check these results.

- Which subagent the router selects
- Whether your conditions trigger and your actions are called at the right points in the conversation, with the right inputs
- Whether your Agent Script syntax is valid
- What your data library and custom knowledge actions return

Refine your instructions and script based on how the agent responds, with help from Agentforce Optimizer. Preview results don't exactly match what reps see, so test how Service Assistant generates service plans on live records. For the steps, see the Simulate Your Workflow in Preview task in [Migrate Service Assistant Agents to Agentforce Builder](https://help.salesforce.com/s/articleView?id=service.sp_migrate_nga.htm&release=264.0.0&type=5 "Migrate your Service Assistant agents from the legacy builder to the new Agentforce Builder, finish them in Agent Script, test them, and activate them.").

**Why do I test on live records?**

Creating a service plan on a record is the only way to test full functionality. On a live record, you see how Service Assistant combines your instructions, actions, and knowledge into a plan, and how it reasons in real time.

**How do I test migrated agents on live records?**

Keep your existing agents selected as defaults on the Service Assistant setup page for each object, and then activate the migrated version. Activating the migrated version deactivates the version that was active.

If you use multiple agents and have a routing configuration set, activate all the agents in your assignment flow together. Then create new records to test, and confirm that the right agent is assigned to each record.

**Can I use agent optimization with Service Assistant?**

[Agent optimization](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize.htm&type=5&language=en_US) is supported only in Agentforce Builder. In Agentforce Builder, you can ask Agentforce Optimizer what to improve in your agent, including its subagents and actions, and it can apply the changes and test them. See [Build, Extend, and Troubleshoot with Agent Optimizer in Agentforce Builder (Beta)](https://help.salesforce.com/s/articleView?id=ai.agent_optimize_dev.htm&type=5&language=en_US).

**Which Agentforce tools does Service Assistant support?**

Service Assistant supports Agent Script and Agentforce Optimizer in Agentforce Builder. It doesn't support these tools.

- Agentforce Testing Center
- Agentforce Analytics
- [Agentforce Observability](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_use.htm&type=5&language=en_US)
- Agent Health Monitoring
- Agentforce Grid
- Agent Session Tracing

For example, you can't complete the Agentforce Observability setup in Agentforce Studio or view scores and other results for Service Assistant agents. Agentforce Analytics doesn't include data from non-Agentforce agents.