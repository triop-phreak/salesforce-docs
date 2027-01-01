---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05c387178ad789c5d8be596019e3fa9a85097852ad5313c00681861b7e7652b8
title: Migrate Service Assistant Agents to Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_migrate_nga.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_migrate_nga.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f754a191f78f2aa85cce80ae49162c81462ec2db2e141ae7c2384650287b26e7
description: Migrate your Service Assistant agents from the legacy builder to the new Agentforce Builder, finish them in Agent Script, test them, and activate them.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Migrate Service Assistant Agents to Agentforce Builder

Migrate your Service Assistant agents from the legacy builder to the new Agentforce Builder, finish them in Agent Script, test them, and activate them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before you start, review the [Service Assistant Agent Template](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&type=5&language=en_US). It describes the default template configuration, including the agent router, variables, instructions, language settings, and data grounding that the migrated agent uses. We assume that you know the basics of the new Agentforce Builder, including Agent Script and Agentforce Optimizer. See these resources.

- [Explore Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_tour.htm&type=5&language=en_US)
- [Agent Script](https://help.salesforce.com/s/articleView?id=ai.agent_script.htm&language=en_US)
- [Get Started with Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-script.html)
- [Planning and Designing for Agent Script](https://help.salesforce.com/s/articleView?id=ai.agent_migrate_plan_design.htm&type=5&language=en_US)
- [Build, Extend, and Troubleshoot with Agent Optimizer in Agentforce Builder (Beta)](https://help.salesforce.com/s/articleView?id=ai.agent_optimize_dev.htm&type=5&language=en_US)

The steps provide you with an overview of how to migrate your Service Assistant agents to the new Agentforce Builder, and what to do to configure them for your specific use cases. The fundamentals of using Agent Script, creating actions, and building agents stay the same as for any other agent.

Migration is available starting December 2, 2026. From that date, you can no longer create new agents in the legacy builder, but you can still create new versions of your existing legacy agents. You can continue to use your legacy agents while you migrate. For background, including who needs to migrate, what stays the same, and what changes for reps, see [Migrate Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_migration.htm&release=264.0.0&type=5 "Understand how Service Assistant agents move from the legacy builder to the new Agentforce Builder, what the migration tool does, and how to test and activate migrated agents.") and [Service Assistant Agent Migration FAQ](https://help.salesforce.com/s/articleView?id=service.sp_faq_nga.htm&release=264.0.0&type=5 "Get answers to common questions about who needs to migrate Service Assistant agents, what the migration tool changes, and how to test and activate migrated agents. Migration is available starting December 2, 2026.").

## Prepare Your Agents for Migration

Most of your migration time goes to preparing instructions and checking actions. Do this work before you run the migration tool.

1. List every agent in your assignment flow, plus the default agent for case, messaging, and voice. Note each agent's subagents, actions, and plan type (dynamic or guidance).
2. Decide the migration order. Migrate the least complex agents first, with few subagents and few actions. Start with one agent per channel so you learn what to fix before you repeat the work.
    
    For how multiple agents work together, see [Multiple Agents in Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&release=264.0.0&type=5 "Learn how to use multiple agents in Service Assistant to create specialized agents that provide issue resolution support for different record types, business units, and products.").
3. Audit the instructions for each subagent. Make each subagent specific to one issue type, and outline your policy or process for that issue. Remove duplicate instructions, resolve conflicting ones, and update outdated guidance. Check that your scope is the first paragraph of the instructions.
    
    The guidelines for subagents and instructions are the same in the new builder as in the legacy builder. Migration moves your instructions as they are. See [Grounding Service Assistant with Subagents](https://help.salesforce.com/s/articleView?id=service.sp_topics_start.htm&release=264.0.0&type=5 "Learn the role of subagents in Service Assistant and review guidelines for creating them.") and [Service Assistant Subagent Best Practices](https://help.salesforce.com/s/articleView?id=service.sp_topics_pb.htm&release=264.0.0&type=5 "Learn our recommended best practices for creating subagents in Service Assistant.").
4. Confirm that each action still works and that your agent user, the ServicePlanner User, has access to what it needs.
    
    See [Service Assistant Agent Template](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&type=5&language=en_US) for the agent user's default configuration and permission sets.
5. Leave the default agents set on the Service Assistant setup page. They keep running while you migrate.

## Run the Migration Tool and Review What It Created

Use the general Agentforce migration tool to create a new, inactive version of each agent, and then review that version before you activate it. Your legacy agents stay active until you activate the migrated version.

1. Run the migration tool for each agent. See [Upgrade an Agent from the Legacy Builder to the New Builder](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create_upgrade.htm&type=5&language=en_US).
2. Open the migrated version in Agentforce Builder. Don't activate it yet.
3. Complete every item in the checklist of fixes that the tool adds at the bottom of Agentforce Builder.
4. Check each subagent's instructions.
    
    The tool moves each subagent's instructions into Agent Script as one block of plain text. The text stays as you wrote it, and your legacy scope becomes the first paragraph of the block. The tool doesn't convert your instructions into full Agent Script, so they don't include conditions, variables, or action formatting.
5. Check your actions in the Actions section.
    
    Your actions migrate as is, and they appear as chips in the Actions section. If your legacy instructions referenced action names, the names stay in the instructions as plain text. You confirm them when you configure your subagents with Agent Script. The template doesn't include any standard subagents or actions, so every subagent and action in your migrated agent is one of yours.
6. Check the default agent router, leave its instructions as they are, and change its model from HyperClassifier.
    
    The tool creates a default agent router that is configured with several variables that determine how Service Assistant understands the issue, routes it to the right subagent, and builds a plan. Don't modify its instructions, description, or reasoning instructions.
    
    The tool sets the router's model to HyperClassifier, which can't be used. If you keep HyperClassifier, the router can send requests to the wrong subagent. Change the router's model to any model other than HyperClassifier. We recommend GPT 5.5. The router's model is separate from the agent's default model that is set to GPT 5.6 Luna, which you can also configure to your preferences.
7. Check the agent-level system instructions, and leave them as they are.
    
    The agent-level system instructions are the main instructions that Service Assistant gets each time it builds a plan for a service rep. They apply to every subagent, and the agent router has its own separate instructions. Service Assistant uses its own prebuilt logic for record resolution, using the instructions at the agent level and in the agent router. If you change them, you're responsible for testing the changes. See [Service Assistant Agent Template](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&type=5&language=en_US) for the full script.
8. Check the variables, and leave the custom ones as they are.
    
    The tool adds six standard variables and eight custom variables, most of which start with `SRA_`. The custom variables control how Service Assistant reasons. If you change them, you're responsible for testing the changes. See [Service Assistant Agent Template](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&type=5&language=en_US) for the full list.
9. Confirm that your data library is still attached and that the agent user is unchanged.
    
    Your data library stays attached, and your knowledge grounding permissions don't change. The migrated version keeps your agent's existing agent user, the ServicePlanner User, with its Service Planner Agent User and Agentforce\_Service\_Assistant Permissions permission sets. Don't remove them. Migration doesn't change your agent user configuration or require any additional permissions.

## Configure Your Subagents with Agent Script

Plain-text instructions work after migration, so you can activate without this task. Add Agent Script when you want more control with conditions and varibales.

Conditions and variables apply to dynamic plans only. If you use guidance plans, skip this task and see Reassign Quick Actions for Guidance Plans.

Here's how this works for a Travel Documentation subagent that helps a rep with a traveler's entry requirements. The subagent has three actions: Get Travel Record, Draft or Revise Email, and a knowledge action for Kenya travel and entry regulations.

After migration, the subagent's Reasoning Instructions hold your legacy scope as the first paragraph, followed by "Additional instructions follow:" and then each of your instructions as its own paragraph. The text stays as you wrote it. The actions appear under Actions Available for Reasoning. For more syntax and options, see [Agent Script](https://help.salesforce.com/s/articleView?id=ai.agent_script.htm&type=5&language=en_US).

![The Travel Documentation subagent after migration, showing its description, its reasoning instructions with the legacy scope first, and the actions available for reasoning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_migration_subagent.png)

1. In Agentforce Builder, open the subagent.
2. Confirm that each action that your instructions mention is available to the subagent.
    
    Your actions appear as chips in the subagent's Actions section, and your instructions refer to them by name as plain text. For example, the instruction "As a first step, always retrieve the traveler's record using the Get Travel Record action" mentions one action. Check that the Get Travel Record action appears in the Actions section and that the name matches exactly.
3. Add variables for the values that your steps pass along, such as a record ID.
    
    Give each variable a name, a type, and a description. For example, a Travel Documentation subagent can store the traveler's record ID in a variable, so later steps can check whether the lookup has run.
4. Add conditions that run an action first, and then set a variable from its output. Continue to use language such as "As a first step" in your instructions.
    
    A condition checks a variable, and the action runs only when the condition is met. For example, the record lookup runs while the record ID variable is empty, and then sets the variable from the action's output. Keep the natural-language wording of your instructions, such as "As a first step, always retrieve the traveler's record." It tells the agent and your reps the intended order, and the condition enforces it.
5. Put the instructions that depend on that result inside a condition that checks the variable.
    
    For example, the submission process, checklist, and email instructions appear only after the record ID variable has a value, so they wait for the lookup.
6. Keep the legacy scope as the first paragraph of the subagent's instructions.
7. Save your changes, and fix any validation errors.
    
    If you need help, ask Agentforce Optimizer. See [Agent Optimizer (Beta)](https://help.salesforce.com/s/articleView?id=ai.agent_optimize_dev.htm&type=5&language=en_US).

## Reassign Quick Actions for Guidance Plans

If you use guidance plans for case, reassign each quick action to its subagent after migration.

Guidance plans apply only to case, and their instructions stay static. They don't support Agent Script logic, so you can't add conditions or variables, and you can't reference actions in your instructions. Plan steps never reference the actions that you assign to a subagent, but service reps can ask for them on demand in the agent chat.

Quick actions appear as buttons in plan steps, and reps use them to run an action. Quick actions migrate as they are, but you reassign each one to its subagent. Skip this task if you use only dynamic plans.

1. In Agentforce Builder, open the subagent.
2. Click **Quick Actions** at the top of the builder, and then reassign each quick action that the subagent used in the legacy builder.
    
    The guidelines and setup steps for quick actions in guidance plans don't change. See [Grounding with Quick Actions](https://help.salesforce.com/s/articleView?id=service.sp_qa.htm&type=5&language=en_US) and [Set Up Quick Actions](https://help.salesforce.com/s/articleView?id=service.sp_qa_setup.htm&type=5&language=en_US).
3. Check that the subagent's actions are still assigned. Plan steps don't reference them, but service reps can ask for them on demand in the agent chat.

## Set Up Knowledge Actions

Your data library already grounds the agent. To narrow a subagent to specific content, add a custom knowledge action that uses a retriever, or add a library to the subagent.

Service Assistant supports all [Agentforce Data Library](https://help.salesforce.com/s/articleView?id=ai.data_library_concept.htm&type=5&language=en_US) types and custom retrievers. The Knowledge data type is the standard data type, and Service Assistant supports both the Salesforce Knowledge and Enterprise Knowledge data types. You attach one data library to the agent in the Data section of the agent editor, and that library can be only one type. This limit doesn't apply to libraries that you add to subagents. If you migrate an agent from the legacy builder, its data library stays attached and its configuration doesn't change. The template doesn't include custom knowledge actions, so add them only to the subagents that need more specific content.

Service Assistant automatically retrieves knowledge from all your knowledge sources at each step, including knowledge actions, libraries added to the subagent, and the agent's data library. It runs a new search at each new step and whenever a rep sends a message in the agent chat. When Service Assistant works on a record, it first searches the libraries attached to the matching subagent, based on the information on the record. It then uses the agent's data library as broader context from your entire library. You don't need to mention your knowledge sources in the subagent's instructions. For more about how Service Assistant searches, see [Service Assistant Agent Template](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&type=5&language=en_US).

A custom knowledge action is a custom action that uses a retriever. The retriever sets the filtering logic, and you can use any individual retriever that you create in Data 360. For example, a refund subagent has a knowledge action that searches your refund policies, and an account subagent has a knowledge action that searches your account articles.

1. In Agentforce Builder, open the subagent.
2. Add a custom knowledge action that uses a retriever.
    
    Create the action in Agentforce Builder to make it available only to this agent, or create it in the asset library to reuse it in multiple agents and subagents. Each knowledge action uses one retriever. Add several actions to a subagent to search several sources.
3. Optional: To ground the subagent directly in files, add a library to it instead of, or in addition to, a knowledge action.
    
    From the Create Action setting of the subagent, ground the subagent in a Data Library Express (Beta) or a general data library. Data Library Express supports up to 100 MB per library and English-language PDF, HTML, TXT, and MD files. Data Library handles complex documents with infographics and supports up to 1,000 multilingual PDF, HTML, and TXT files. You can add as many libraries to a subagent as you need.

- If a knowledge action uses a custom retriever, the agent user needs access to all the data model objects (DMOs) that were created for that retriever.
- Creating a knowledge action follows the same guidelines and best practices as any other custom action. See [Create a Custom Retriever Action](https://help.salesforce.com/s/articleView?id=ai.data_library_retriever_action.htm&type=5&language=en_US) and [the considerations for custom actions](https://help.salesforce.com/s/articleView?id=ai.copilot_considerations.htm&type=5&language=en_US).
- Data Library Express is an easier way to ground a subagent in files. You upload your files and Agentforce creates the retriever for you. For larger libraries or content with images, complex tables, or graphics, use an Agentforce Data Library. See [What Are Express Libraries? (Beta)](https://help.salesforce.com/s/articleView?id=ai.data_library_express_learn_about.htm&type=5&language=en_US).

## Check Your Language Settings

Service Assistant generates dynamic plans in the agent's Default Language and translates each plan into the rep's preferred language if that language is an Allowed Language.

Language Settings apply to dynamic plans. Guidance plans require a separate language configuration, and the Language Settings don't apply. See [Guidance Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_translation.htm&release=264.0.0&type=5 "Learn how and when Service Assistant translates guidance service plans.").

1. In the Language Settings section of Agentforce Builder, check the Default Language and the Allowed Languages. To understand how Service Assistant translates dynamic plans, see [Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation.htm&release=264.0.0&type=5 "Learn how and when Service Assistant translates dynamic plans.").
2. Add the language parameter to your agent's Agent Script, and complete the Service Assistant language configuration. See [Set Up Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation_setup.htm&release=264.0.0&type=5 "Add a language parameter to your agent's Agent Script so that Service Assistant translates dynamic plans into service reps' languages.").

## Improve Your Script with Agentforce Optimizer

After you finish the basics, use Agentforce Optimizer in Agentforce Builder to refine your migrated agent. Describe what you want in plain language, and Optimizer proposes changes to your Agent Script for you to review.

Optimizer is a built-in coding agent. You don't need to be an Agent Script developer to use it. Optimizer works only in Agentforce Builder, and it's included at no additional cost. For more use cases and for billing, session, and model considerations, see [Build, Extend, and Troubleshoot with Agent Optimizer in Agentforce Builder (Beta)](https://help.salesforce.com/s/articleView?id=ai.agent_optimize_dev.htm&type=5&language=en_US).

After migration, use Optimizer to resolve validation errors that come from differences between the legacy builder and the new builder. You can also ask it to improve your migrated instructions. It reviews your plain-text instructions, suggests improvements, and adds deterministic controls, such as conditions and variables, to improve reliability and performance.

1. In Agentforce Builder, open the migrated version of your agent, and open Agentforce Optimizer.
2. Describe what you want Optimizer to do.
    
    Ask in plain language, and name the subagent. For example, ask Optimizer to fix the validation errors in your agent, to optimize a subagent's instructions, or to run a quick health check on a subagent. If you want to add a condition, describe the order that you want. For example, ask it to look up the traveler's record before the Travel Documentation subagent follows its other instructions.
3. Review the changes that Optimizer proposes.
    
    Optimizer explains what it plans to change and why, and it simulates the change to confirm that it works as expected. You can accept or decline before anything is applied. If Optimizer can't find an existing action that fits, it creates a placeholder action and flags it for you to finish. Don't accept changes to the default agent router or the custom `SRA_` variables.
4. Test your agent with Optimizer.
    
    Ask Optimizer to test a subagent or conversation path against different personas, such as a frustrated customer, variations in input, or edge cases. Optimizer runs the test conversations in Preview, summarizes what it finds, including latency, routing issues, and gaps, and proposes targeted fixes. It then re-runs the tests to confirm that the fixes worked. If you're already testing in a Preview conversation, click **Ask Optimizer** in the Interaction Summary panel to add the conversation to Optimizer's context.

Optimizer works with general Agentforce agents and doesn't have context about Service Assistant. It bases its suggestions on your script, not on how Service Assistant reasons on a live record. Review its suggestions, and confirm the results on live records.

## Simulate Your Workflow in Preview

Agentforce Testing Center isn't supported for Service Assistant. Use Preview in Agentforce Builder to test how each subagent responds to a realistic customer issue, and refine your instructions and Agent Script before you test on live records.

This task is phase 1 of testing. Phase 2 is activating the migrated version and testing on live records.

Preview runs your agent as a standalone agent. It doesn't include Service Assistant's built-in reasoning and logic that guide issue resolution on a record. It doesn't run on a real record or generate a full service plan, so its results don't exactly match what reps see. Use Preview to test the part that you control: how each subagent follows your instructions and Agent Script.

To do that, write your own test scenarios based on your subagents. A scenario is a realistic issue that a customer brings to a subagent. For each scenario, you enter utterances, which are the messages that the customer would send to describe the issue. Then you check how the agent responds, and refine your instructions and script with Agentforce Optimizer.

1. In Agentforce Builder, open Preview, and select Simulate mode.
    
    Simulate mode checks your agent's setup, including its logic and workflow, without changing your data. Use it to confirm that the agent selects the right subagents and actions and responds the way you want. You don't need Live Test mode, because you test with real records in phase 2.
2. Optional: In the Context Variables tab, set the values of the variables that your agent uses to match the context of a real record.
    
    Because Preview doesn't run on a record, it has no record data to fill your variables. For example, if your conditions depend on a record ID variable that you added, set a sample value so that those conditions can run. Leave the Service Assistant variables that the template provides as they are.
3. Write a test scenario for each subagent, based on its scope and instructions.
    
    For example, for a Travel Documentation subagent, a scenario is a traveler who asks about entry requirements. Include scenarios that trigger your conditions and actions, such as the record lookup that must run first. If you use multiple agents, test each agent on its own, with scenarios that match the records your flow sends to it.
4. Act as the customer, and enter the scenario's utterances in the order that the conversation would happen.
    
    Include the details that your instructions and actions expect, such as the traveler's name, at the point where the customer would give them.
5. Check how the agent responds in the Interaction Summary, Trace, and Variables tabs.
    
    - Which subagent the router selects
    - Whether your conditions trigger and your actions are called at the right points in the conversation, with the right inputs
    - Whether your Agent Script syntax is valid
    - What your data library and custom knowledge actions return
6. Refine your subagent based on how the agent responded, reset the Preview session, and run the scenario again.
    
    Click **Ask Optimizer** in the Interaction Summary panel to send Optimizer the session. It diagnoses issues and proposes changes that you can accept or decline. You can also edit your instructions or Agent Script yourself.

## Activate and Test on Live Records

Phase 2 of testing: creating a plan on a real record is the only way to test full behavior. To test on live records, activate the migrated version.

1. Confirm that your default agents are selected on the Service Assistant setup page.
2. Activate the migrated version of each agent. If you use multiple agents, activate all the agents in your assignment flow together.
    
    Activating the migrated version deactivates the version that was active. Your flow needs no changes, because it references each agent by API name. You can activate agents one at a time instead, but until you activate them all, your flow sends some records to migrated agents and others to legacy agents.
3. Create new cases, messaging sessions, or voice calls, and check the plans. Test each channel you use.
4. If you use multiple agents, create a record for each scenario your flow covers, and confirm that the flow assigns each record to the right agent.

Keep these points in mind after you activate the migrated version of each agent.

- Records get plans from the migrated agent when it's active, including in a sandbox. If you need to, reactivate the legacy version.
- Your legacy agents stay accessible in the legacy builder. There's no set date when they become unsupported, and you're notified ahead of a planned disablement date.
- Agentforce Observability and Agentforce Analytics don't support Service Assistant agents.
- Nothing changes for service reps, and pricing doesn't change.