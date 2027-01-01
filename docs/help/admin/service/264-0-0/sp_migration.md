---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78cb4fab6a5e3eeb44a5677d76b7f84feba5f9e5ca26ff805d14878761619d0e
title: Migrate Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efdf322471b99dc4a78424135d95a33c2af88f876c2d0103c31cba85b3563554
description: Understand how Service Assistant agents move from the legacy builder to the new Agentforce Builder, what the migration tool does, and how to test and activate migrated agents.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Migrate Service Assistant

Understand how Service Assistant agents move from the legacy builder to the new Agentforce Builder, what the migration tool does, and how to test and activate migrated agents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Starting December 2, 2026, you build and manage Service Assistant agents in the new Agentforce Builder, and you can no longer create new Service Assistant agents in the legacy builder. Your legacy agents are still operable, and you can still create new versions of your existing legacy agents. Your legacy agent configuration remains unchanged, and you can continue to use legacy Service Assistant agents during migration. See the [What the Migration Tool Does and What Stays the Same](https://help.salesforce.com/s/articleView?id=service.sp_migration.htm&release=264.0.0&type=5).

The general process for migrating a Service Assistant agent is the same as for any other agent. You use the Agentforce migration tool, as described in [Upgrade an Agent from the Legacy Builder to the New Builder](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create_upgrade.htm&type=5&language=en_US). You work with [Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-script.html) and [Agentforce Optimizer](https://help.salesforce.com/s/articleView?id=ai.agent_optimize_dev.htm&type=5&language=en_US) in the same way. To get familiar with the new builder, see [Explore Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_tour.htm&type=5&language=en_US).

What makes Service Assistant different is its agent template. The template comes with default configurations, including a router, system instructions, and variables, that you need to know before you migrate. Review the [Service Assistant Agent Template](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&type=5&language=en_US) reference before you get started with migration.

This article provides an overview of the changes that occur when you migrate your existing agents from the legacy builder, what the migration tool does, and how to test and activate your migrated agents. For specific migration guidance, see [Migrate Service Assistant Agents to Agentforce Builder](https://help.salesforce.com/s/articleView?id=service.sp_migrate_nga.htm&release=264.0.0&type=5 "Migrate your Service Assistant agents from the legacy builder to the new Agentforce Builder, finish them in Agent Script, test them, and activate them."). For general migration questions, review the [Service Assistant Agent Migration FAQ](https://help.salesforce.com/s/articleView?id=service.sp_faq_nga.htm&release=264.0.0&type=5 "Get answers to common questions about who needs to migrate Service Assistant agents, what the migration tool changes, and how to test and activate migrated agents. Migration is available starting December 2, 2026.").

- [Who Needs to Migrate](https://help.salesforce.com/s/articleView?id=service.sp_migration.htm&release=264.0.0&type=5)
- [Prepare Your Instructions](https://help.salesforce.com/s/articleView?id=service.sp_migration.htm&release=264.0.0&type=5)
- [Migration at a Glance](https://help.salesforce.com/s/articleView?id=service.sp_migration.htm&release=264.0.0&type=5)
- [Service Assistant Agent Template](https://help.salesforce.com/s/articleView?id=service.sp_migration.htm&release=264.0.0&type=5)
- [What the Migration Tool Does and What Stays the Same](https://help.salesforce.com/s/articleView?id=service.sp_migration.htm&release=264.0.0&type=5)
- [Plan Types](https://help.salesforce.com/s/articleView?id=service.sp_migration.htm&release=264.0.0&type=5)
- [What's New in the New Builder](https://help.salesforce.com/s/articleView?id=service.sp_migration.htm&release=264.0.0&type=5)
- [Knowledge Grounding](https://help.salesforce.com/s/articleView?id=service.sp_migration.htm&release=264.0.0&type=5)
- [Agentforce Optimizer](https://help.salesforce.com/s/articleView?id=service.sp_migration.htm&release=264.0.0&type=5)
- [Language Settings](https://help.salesforce.com/s/articleView?id=service.sp_migration.htm&release=264.0.0&type=5)
- [Migrating Multiple Agents](https://help.salesforce.com/s/articleView?id=service.sp_migration.htm&release=264.0.0&type=5)
- [Testing and Activation](https://help.salesforce.com/s/articleView?id=service.sp_migration.htm&release=264.0.0&type=5)

## Who Needs to Migrate

If you have Service Assistant agents for case, messaging, or voice in production or in a sandbox, use the Agentforce migration tool to move them to the new builder. If you don't have any Service Assistant agents yet, build your agents directly in the new builder.

Starting December 2, 2026, you can no longer create new Service Assistant agents in the legacy builder. You can still create new versions of your existing legacy agents. Your existing agents keep running if they're set as the default agent or used in an assignment flow.

Most of your migration time goes to preparing your instructions and checking your actions, so start as soon as possible.

## Prepare Your Instructions

The guidelines for subagents and instructions are the same in the new builder as in the legacy builder. Migration moves your instructions as they are, so your migrated agents are only as good as the instructions you start with. Before you run the migration tool, audit each subagent.

- Make each subagent specific to one issue type, and outline your policy or process for that issue.
- Remove duplicate instructions, resolve conflicting ones, and update outdated guidance.
- Check that your scope is the first paragraph of the subagent's instructions. The tool keeps your legacy scope as the first paragraph.
- Confirm that each action your instructions mention still works and that the ServicePlanner User has access to what it needs.

The tool moves each subagent's instructions into Agent Script as one block of plain text. It doesn't add conditions, variables, or action formatting, so you add those after migration. To get ready, become familiar with Agent Script before you migrate. See [Subagent Best Practices](https://help.salesforce.com/s/articleView?id=service.sp_topics_pb.htm&type=5&language=en_US) and [Planning and Designing for Agent Script](https://help.salesforce.com/s/articleView?id=ai.agent_migrate_plan_design.htm&type=5&language=en_US).

## Migration at a Glance

Migration for Service Assistant follows these general steps. Find more guidance in [Migrate Service Assistant Agents to Agentforce Builder](https://help.salesforce.com/s/articleView?id=service.sp_migrate_nga.htm&release=264.0.0&type=5 "Migrate your Service Assistant agents from the legacy builder to the new Agentforce Builder, finish them in Agent Script, test them, and activate them.").

1. **Review your subagents**. Audit your subagents so each one is specific to one issue type. Remove duplicates, resolve conflicts, and update outdated guidance. Our guidelines for creating subagents and instructions remain the same. See [Grounding with Subagents](https://help.salesforce.com/s/articleView?id=service.sp_topics_start.htm&type=5&language=en_US) and [Subagent Best Practices](https://help.salesforce.com/s/articleView?id=service.sp_topics_pb.htm&type=5&language=en_US).
2. **Keep your default agents set as they are**. Don't change the default agents that you set on the Service Assistant setup page for case, messaging, and voice. They stay active while you migrate.
3. Run the migration tool. Use the general Agentforce migration tool, as described in [Upgrade an Agent from the Legacy Builder to the New Builder](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create_upgrade.htm&type=5&language=en_US). It creates a new, inactive version of your agent.
4. **Review what's migrated**.
    - Your subagent instructions move into Agent Script as one block of plain text per subagent. The migration tool doesn't convert your instructions into full Agent Script, so they don't include conditions, variables, or action formatting.
    - A default agent router sends each request to the right subagent. The migration tool sets the router's model to HyperClassifier, which can't be used, so change the router's model after you migrate.
    - Review the custom variables that migration adds. These help Service Assistant with plan reasoning and processing. See [Service Assistant Agent Template](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&release=264.0.0&type=5 "The Service Assistant agent template comes with preconfigured components that Service Assistant uses to process case, messaging, and voice records.").
5. **Complete your setup in the new builder**.
    - For dynamic plans, use Agent Script to add conditions, variables, and actions that control which steps run, in what order, and what happens based on the result.
    - For case guidance plans, configure quick actions in the Quick Actions section. Quick actions migrate as they are, but you reassign each quick action to its subagent. Guidance plans don't support Agent Script logic.
    - Add custom knowledge actions to your subagents if you want to scope them to specific knowledge articles. See the Knowledge Grounding section.
    - Check your language settings. Service Assistant supports translation of dynamic plans. See the Language Settings section.
6. **Improve your agent with agent optimization**. In Agentforce Builder, ask [Agentforce Optimizer](https://help.salesforce.com/s/articleView?id=ai.agent_optimize_dev.htm&type=5&language=en_US) what to improve in your subagents, actions, and routing. See the Agentforce Optimizer section.
7. **Test your agent**. Start with Preview in Simulate mode. Write your own test scenarios for each subagent, and enter them as the customer would to check your Agent Script and subagent selection. Preview doesn't generate a full service plan, and Agentforce Testing Center isn't supported. Generate service plans on live records to test full plan behavior. See the Testing and Activation section.
8. **Activate the migrated version**. Activating it deactivates the version that was active. If you use multiple agents, activate all the agents in your assignment flow together. See the Migrating Multiple Agents section.

## Service Assistant Agent Template

Service Assistant agents in the new builder are built from a default template, so some parts are already set for you. The template contains an agent user, default variables, agent-level system instructions, a default agent router, and a default model. It doesn't provide any subagents, actions, or knowledge grounding, so you add those yourself.

The agent-level system instructions are the main instructions that Service Assistant gets each time it builds a plan for a service rep. They apply to every subagent. The agent router has its own separate instructions. Service Assistant uses its own prebuilt logic for record resolution, using the instructions at the agent level and in the agent router.

The default model is GPT 5.6 Luna, and you can configure it to your preferences. The agent router uses its own model, GPT 5.5, which is separate from the default model. The migration tool sets the router's model to HyperClassifier on migrated agents, so you change the router's model after you migrate. Find the steps in [Migrate Service Assistant Agents to Agentforce Builder](https://help.salesforce.com/s/articleView?id=service.sp_migrate_nga.htm&release=264.0.0&type=5 "Migrate your Service Assistant agents from the legacy builder to the new Agentforce Builder, finish them in Agent Script, test them, and activate them.").

Agents that you create directly from the template and agents that you migrate use the same template.

Find full details about the template in [Service Assistant Agent Template](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&release=264.0.0&type=5 "The Service Assistant agent template comes with preconfigured components that Service Assistant uses to process case, messaging, and voice records.").

## What the Migration Tool Does and What Stays the Same

The Agentforce migration tool creates a new, inactive version of your agent and converts it to the new Service Assistant agent template. It doesn't activate the new version or change your existing agents. Your existing agents can be active or inactive when you migrate, and migration doesn't affect active plans or configurations.

The migrated version keeps your agent's name, permissions, and API name. Your legacy agents stay active and editable while you migrate, so your service reps aren't affected until you activate the migrated version. Your legacy agents also stay accessible in the legacy builder. There's no set date when they become unsupported, and you're notified ahead of a planned disablement date.

The tool moves each subagent's instructions into [Agent Script](https://help.salesforce.com/s/articleView?id=ai.agent_script.htm&type=5&language=en_US) as one block of plain text, with your legacy scope as the first paragraph. It doesn't convert your instructions into full Agent Script with conditions, variables, or action formatting, so you modify the Agent Script for each subagent to add them yourself. For guidance, see [Planning and Designing for Agent Script](https://help.salesforce.com/s/articleView?id=ai.agent_migrate_plan_design.htm&type=5&language=en_US).

Your actions migrate as they are, and action names in your instructions stay as plain text, so you confirm that each one matches an action in the subagent. The tool also creates the default agent router, adds the standard and custom variables that Service Assistant needs, and keeps your data library attached. It adds a checklist of items that need your input at the bottom of Agentforce Builder.

The migrated version keeps your agent's existing agent user, the ServicePlanner User, and all its assigned permission sets. Your agent user configuration doesn't change, and migration doesn't require any additional permissions.

Keep the default agents that you set on the Service Assistant setup page for case, messaging, and voice as they are. They keep running during migration, and your settings on that page don't change. Nothing changes for your service reps. The Service Assistant component and user interface on record pages stay the same, and you don't need a new license or pay more.

## Plan Types

Migration supports dynamic plans and guidance plans. Your plan type determines how much control you have over your agent's behavior in Agent Script after migration.

- For dynamic plans, your instructions move into Agent Script as plain text. You add conditions, variables, and actions to control which steps run, in what order, and what happens based on the result. You can reference actions directly in your instructions.
- Guidance plans apply only to case, and their instructions stay static. Guidance plans don't support Agent Script logic, so you can't add conditions or variables, and you can't reference actions in your instructions. Plan steps never reference the actions that you assign to a subagent, but service reps can ask for them on demand in the agent chat. Quick actions appear as buttons in plan steps, and reps use them to run an action. Quick actions migrate as they are, and you reassign each one to its subagent in the Quick Actions section. The guidelines for quick actions don't change. See [Grounding with Quick Actions](https://help.salesforce.com/s/articleView?id=service.sp_qa.htm&type=5&language=en_US) and [Set Up Quick Actions](https://help.salesforce.com/s/articleView?id=service.sp_qa_setup.htm&type=5&language=en_US).

## What's New in the New Builder

Some things work differently in the new builder, so check these areas as you migrate.

- The template doesn't include any standard subagents or actions. The General CRM and General FAQ subagents that agent chat required in the legacy builder are no longer needed, because the logic these subagents provided is built in. Keeping or removing them doesn't affect your agent.
- The migration tool adds standard variables and custom variables that control how Service Assistant reasons and provides issue resolution for records. Don't modify the custom variables. For full details, see [Service Assistant Agent Template](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&release=264.0.0&type=5 "The Service Assistant agent template comes with preconfigured components that Service Assistant uses to process case, messaging, and voice records.").
- Service Assistant now supports all Agentforce Data Library types and custom retrievers, scoped knowledge search for subagents, and translation of dynamic plans. The next sections describe each change.

## Knowledge Grounding

Your data library stays attached to your agent when you migrate, and its configuration and your knowledge grounding permissions don't change. Service Assistant uses the library to ground its plans and responses. For more about libraries, see [Agentforce Data Library](https://help.salesforce.com/s/articleView?id=ai.data_library_concept.htm&type=5&language=en_US). Service Assistant runs a new search of your articles at each new step and whenever a rep sends a message in the agent chat.

The new builder changes what you can ground Service Assistant in. Service Assistant now supports all Agentforce Data Library types, not only the Knowledge data type. The Knowledge data type is the standard data type, but you can also build custom retrievers for your use cases. Service Assistant supports both the Salesforce Knowledge and Enterprise Knowledge data types.

You can ground Service Assistant in different ways.

- For the agent, attach one data library in the Data section of the agent editor. That library can be only one type.
- For an individual subagent, add as many libraries as you need. From the Create Action setting of a subagent, ground the subagent in a Data Library Express (Beta) or a general data library. Data Library Express supports up to 100 MB per library and English-language PDF, HTML, TXT, and MD files. See [What Are Express Libraries? (Beta)](https://help.salesforce.com/s/articleView?id=ai.data_library_express_learn_about.htm&type=5&language=en_US). Data Library handles complex documents with infographics and supports up to 1,000 multilingual PDF, HTML, and TXT files.
- For an individual subagent, add a custom knowledge action to scope it to specific knowledge articles. A knowledge action uses one retriever, which sets the filtering logic. You can add several knowledge actions to a subagent to search different sources. See [Create a Custom Retriever Action](https://help.salesforce.com/s/articleView?id=ai.data_library_retriever_action.htm&type=5&language=en_US).

When Service Assistant works on a record, it first searches the libraries attached to the matching subagent, based on the information on the record. It then uses the agent's data library as broader context from your entire library. Service Assistant retrieves knowledge from all of these sources automatically at each step, so you don't need to mention them in your instructions.

Service Assistant has no specific setup steps for data libraries, retrievers, or knowledge actions. Follow the general Agentforce guidance. If a custom knowledge action uses a custom retriever, the agent user needs access to all the data model objects (DMOs) that were created for that retriever.

## Agentforce Optimizer

Agentforce Optimizer is a built-in coding agent in Agentforce Builder to help build, modify, and test your Agent Script, instructions, and actions. Describe the instructions or actions you want in plain language, and Optimizer proposes changes to your Agent Script for you to accept or decline.

After you migrate your agents to the new builder, use Agentforce Optimizer to resolve validation errors, improve your plain-text instructions, and add conditions and variables without writing the Agent Script yourself. You can also ask it to test a subagent against different scenarios and fix what it finds. For more details, see [Build, Extend, and Troubleshoot with Agent Optimizer in Agentforce Builder (Beta)](https://help.salesforce.com/s/articleView?id=ai.agent_optimize_dev.htm&type=5&language=en_US).

Optimizer doesn't have context about Service Assistant's built-in reasoning logic. It bases its suggestions on your script, not on how Service Assistant reasons on a live record. Always test your agent configuration on live records. Agentforce Observability and Agentforce Analytics don't support Service Assistant agents.

## Language Settings

The new builder supports translation of dynamic plans. To make sure that Service Assistant always responds in the rep's language, set your Default Language and Allowed Languages in the Language Settings section. For more information, see [Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation.htm&release=264.0.0&type=5 "Learn how and when Service Assistant translates dynamic plans.") and [Set Up Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation_setup.htm&release=264.0.0&type=5 "Add a language parameter to your agent's Agent Script so that Service Assistant translates dynamic plans into service reps' languages.").

Service Assistant shows a dynamic plan in the language of the user who starts the plan. If that language isn't one of the agent's Allowed Languages, Service Assistant uses the agent's Default Language. The language changes only when a service rep sends a message in the agent chat, and a rep who joins later doesn't change it. The plan summary always shows in English.

To translate dynamic plans, add a language parameter to your agent's Agent Script. This parameter is required for each Service Assistant agent and each agent version that you want to use. See [Set Up Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation_setup.htm&release=264.0.0&type=5 "Add a language parameter to your agent's Agent Script so that Service Assistant translates dynamic plans into service reps' languages.").

Agentforce Builder lists only parent languages, such as French. When you select a parent language, Service Assistant supports its regional variants, such as French (Canada). Adaptive Language Mode (Beta) isn't supported for Service Assistant.

Guidance plans require a separate language configuration, and the Language Settings don't apply. See [Guidance Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_translation.htm&release=264.0.0&type=5 "Learn how and when Service Assistant translates guidance service plans.").

## Migrating Multiple Agents

If you use multiple agents, your assignment flow references each agent by its API name, so the flow needs no changes. Start with the agents in your flow and the default agent, and migrate the least complex agents first. Begin with one agent per channel to learn what to fix before you repeat the work.

Migrated versions are inactive, so they can't receive live records until you activate them. Test each migrated agent on its own in Preview, with scenarios that match the records that your flow sends to it. When you activate a migrated version, the flow selects it automatically.

Activate all the agents in your assignment flow together so that your flow sends every record to a migrated agent. If you activate them one at a time, your flow sends some records to migrated agents and others to legacy agents until you activate them all. For more about multiple agents, see [Multiple Agents in Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&release=264.0.0&type=5 "Learn how to use multiple agents in Service Assistant to create specialized agents that provide issue resolution support for different record types, business units, and products.").

## Testing and Activation

Agentforce Testing Center isn't supported for Service Assistant, so you test in two phases.

- **Phase 1**: Simulate your workflow in Preview. Preview runs your agent as a standalone agent, without Service Assistant's built-in reasoning and logic. It doesn't run on a record or generate a full service plan, so use it to test the part that you control: how each subagent follows your instructions and Agent Script. Use Simulate mode, because Live Test mode doesn't apply when you test on records in phase 2.
- **Phase 2**: Activate and test on live records. Creating a service plan on a record is the only way to test full behavior. Activate the migrated version, and then check the plans that Service Assistant creates on each channel that you use.

In phase 1, write your own test scenarios based on your subagents. A scenario is a realistic issue that a customer brings to a subagent. Enter the messages that the customer would send, and check:

- Which subagent the router selects
- Whether your conditions trigger and your actions run at the right points with the right inputs
- Whether your Agent Script is valid
- What your knowledge returns

Then refine your instructions and script with Agentforce Optimizer. Preview results don't exactly match what reps see.

When you activate the migrated version, it deactivates the version that was active, and your records get plans from the migrated agent, including in a sandbox. If you need to, reactivate the legacy version. If you use multiple agents, test a record for each scenario that your flow covers and confirm that the flow assigns each record to the right agent. See the Migrating Multiple Agents section.

#### See Also

- [Service Assistant Agent Migration FAQ](https://help.salesforce.com/s/articleView?id=service.sp_faq_nga.htm&release=264.0.0&type=5 "Get answers to common questions about who needs to migrate Service Assistant agents, what the migration tool changes, and how to test and activate migrated agents. Migration is available starting December 2, 2026.")
- [Migrate Service Assistant Agents to Agentforce Builder](https://help.salesforce.com/s/articleView?id=service.sp_migrate_nga.htm&release=264.0.0&type=5 "Migrate your Service Assistant agents from the legacy builder to the new Agentforce Builder, finish them in Agent Script, test them, and activate them.")