---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30942299434e5d42066a67f8a82a0314fcee560a1c4c525ccdbb0b87732fd30e
title: Operational Considerations for Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_considerations_ops.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_considerations_ops.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ecc3040fa1cf8703374ea158b16b24b595db633c31b9349a849fe7da59e9130
description: Review the Adaptive Experience and the operational changes that most affect how you set up and run Service Assistant.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Operational Considerations for Service Assistant

Review the Adaptive Experience and the operational changes that most affect how you set up and run Service Assistant.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

As of July 21, 2026, Service Assistant is a proactive AI agent that actively monitors the case, messaging session, or voice call record and orchestrates a set of agent functions that help your service reps resolve the record in real time. See the [Release Notes](https://help.salesforce.com/s/articleView?id=release-notes.rn_ai_agents_sa.htm&release=264&type=5&language=en_US).

Service Assistant provides step-by-step resolution guidance in real time through service plans that are grounded in your company data. In addition, Service Assistant offers agent capabilities that provide additional resolution assistance.

Together, the service plans and capabilities Service Assistant provides make up the Adaptive Experience, and they come together in the Service Assistant component. The component shows as a panel on the record page and serves as the rep's record workspace with a component feed.

Whether you're setting up Service Assistant for the first time or you set it up before this change, this article gives you a general outline of the new experience and the operational changes you can expect. It collects the operational details that most affect how you set up and run Service Assistant, so you have them in one place. Each point is also covered in its respective area of the documentation.

- [Permissions and Licensing](https://help.salesforce.com/s/articleView?id=service.sp_considerations_ops.htm&release=264.0.0&type=5)
- [General Considerations](https://help.salesforce.com/s/articleView?id=service.sp_considerations_ops.htm&release=264.0.0&type=5)
- [Agent Builder Support](https://help.salesforce.com/s/articleView?id=service.sp_considerations_ops.htm&release=264.0.0&type=5)
- [Tasks for Existing Service Assistant Implementations](https://help.salesforce.com/s/articleView?id=service.sp_considerations_ops.htm&release=264.0.0&type=5)
- [Service Assistant Component and Feed](https://help.salesforce.com/s/articleView?id=service.sp_considerations_ops.htm&release=264.0.0&type=5)
- [Plan Generation and Behavior](https://help.salesforce.com/s/articleView?id=service.sp_considerations_ops.htm&release=264.0.0&type=5)
- [Grounding Behavior](https://help.salesforce.com/s/articleView?id=service.sp_considerations_ops.htm&release=264.0.0&type=5)
- [General Feature Considerations](https://help.salesforce.com/s/articleView?id=service.sp_considerations_ops.htm&release=264.0.0&type=5)
- [Capabilities Considerations](https://help.salesforce.com/s/articleView?id=service.sp_considerations_ops.htm&release=264.0.0&type=5)
- [Translation](https://help.salesforce.com/s/articleView?id=service.sp_considerations_ops.htm&release=264.0.0&type=5)

## Permissions and Licensing

Service Assistant requires two add-on licenses: the Service Planner Add-On and the Service Assistant Adaptive Experience Add-On. Both are included with the Agentforce for Service or Agentforce 1 add-ons.

The Service Planner Add-On provides access to the basic service experience: guidance plans and their supported features. The real-time Service Assistant experience and agent chat aren't included with this license. To access the real-time, conversational experience, you need the Service Assistant Adaptive Experience Add-On. See [Service Assistant Permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions.htm&language=en_US).

## General Considerations

Service Assistant now supports two plan types.

- A guidance plan is a static, checklist-style plan that a service rep drafts and redrafts. Guidance plans are supported for cases only (left image).
- A dynamic plan is a real-time, conversational plan that adapts each step to the evolving record data. Dynamic plans are supported for cases, messaging sessions, and voice calls (right image).

![Service plan example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_gp_dp.png)

- For Service Assistant for Case, certain features available for guidance plans aren't available for dynamic plans. These features include similar cases and quick actions. In dynamic plans, agent actions replace quick actions, and similar cases aren't supported. See [Service Plans](https://help.salesforce.com/s/articleView?id=service.sp_plans.htm&language=en_US) and [Extend Service Assistant for Case](https://help.salesforce.com/s/articleView?id=service.sp_extend.htm&language=en_US).
- Service Assistant for Messaging provides additional features, such as Service Replies. See [Messaging Features](https://help.salesforce.com/s/articleView?id=service.sp_features_msg.htm&language=en_US).
- Service Assistant for Voice provides additional features, such as automatically started plans. See [Voice Features](https://help.salesforce.com/s/articleView?id=service.sp_features_vc.htm&language=en_US).
- You can use Service Assistant for Case, Messaging, and Voice at the same time. You can use your agents and configurations across all three objects.
- Service Assistant supports up to 2,000 concurrent users at a time.

## Agent Builder Support

Starting December 2, 2026, you build and manage Service Assistant agents in the new Agentforce Builder. Here's what to know about availability.

- The new Agentforce Builder is available for Service Assistant for Case, Messaging, and Voice. Create new agents from the Service Assistant template, or migrate your existing agents from the legacy builder with the migration tool.
- You can no longer create new Service Assistant agents in the legacy builder. You can still create new versions of your existing legacy agents.
- Your existing agents keep running in the legacy builder until you activate your migrated agents. The migration tool creates a new, inactive version of the same agent, so nothing changes for your service reps until you activate it.
- There's no set date when legacy agents become unsupported, and you're notified ahead of a planned disablement date.
- The new builder supports Agent Script, which lets you add conditions and variables to your subagent instructions, and Preview, which lets you test how the router and your script behave before you test on live records.
- The Service Assistant agent template comes preconfigured with an agent user, variables, agent-level system instructions, an agent router, and a default model. It doesn't include subagents, actions, or knowledge. You add those in Agentforce Builder.
- When you select the template, Agentforce Builder prompts you to name the agent and select an agent user. Choose New User (recommended) to create a ServicePlanner User and apply the full template, including the router, instructions, and variables. Choose Select User to reuse an existing Service Assistant agent user. That option applies only the default user configuration and permissions, so to bring over the full agent configuration, run the migration tool instead. You can use only a ServicePlanner User with this template.
- Translation of dynamic plans is supported only for agents in the new builder.
- Agentforce Testing Center isn't supported for Service Assistant. Test in Preview, and then test on live records.
- Agentforce Observability and Agentforce Analytics don't support Service Assistant agents.

See [Migrate Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_migration.htm&release=264.0.0&type=5 "Understand how Service Assistant agents move from the legacy builder to the new Agentforce Builder, what the migration tool does, and how to test and activate migrated agents."), [Service Assistant Agent Template](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&release=264.0.0&type=5 "The Service Assistant agent template comes with preconfigured components that Service Assistant uses to process case, messaging, and voice records."), [Service Assistant Agent Migration FAQ](https://help.salesforce.com/s/articleView?id=service.sp_faq_nga.htm&release=264.0.0&type=5 "Get answers to common questions about who needs to migrate Service Assistant agents, what the migration tool changes, and how to test and activate migrated agents. Migration is available starting December 2, 2026.").

## Tasks for Existing Service Assistant Implementations

If you're an existing customer from before the release of the new experience on July 21, 2026, select your plan type for cases from the Service Assistant Setup page. Your existing configurations for your subagents, data libraries, and other features stay in place and are used for both plan types. You can keep your current agent and configurations as they are. However, you can turn on only one plan type at a time. You can switch between the plan types, and all your feature configurations and grounding sources are used across plan types.

If you set up Service Assistant before this change, complete these steps.

- Confirm your default agent. If you created an agent before June 30, 2025, that agent is set as the default automatically. Confirm the assignment in the Set Up Your Agent Assignment section of the Service Assistant Setup page. The default agent assignment applies to both case and messaging. See [General Feature Considerations](https://help.salesforce.com/s/articleView?id=service.sp_considerations_ops.htm&release=264.0.0&type=5).
- Select your plan type for cases in the Define Service Plan User Experience section of the Case tab on the Service Assistant Setup page. See [Set Up Service Assistant for Case](https://help.salesforce.com/s/articleView?id=service.sp_setup_case.htm&language=en_US).

## Service Assistant Component and Feed

The Service Assistant component now functions as the service rep's record workspace. It has an agent chat box and a component feed. The feed is where Service Assistant surfaces the service plan steps, agent actions, and capabilities such as Case Catch-Up & Insights, Service Replies, and Conversation Catch-Up. In the chat box, service reps get on-demand help from Service Assistant, such as knowledge lookups or agent actions.

In this example, the left side shows the feed before the plan starts, and the right side shows the agent chat during a plan.

![The Service Assistant component feed. The left panel shows a Case Catch-Up & Insights card and a service plan summary with a Start Plan button. The right panel shows a plan step and an agent chat exchange with a cited knowledge source.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_considerations_comp.png)

- The service plan first shows a summary plan: a short summary of the record and a list of high-level steps to resolve the case or session. Service Assistant generates the summary plan from all your grounding sources, knowledge resources, and subagent instructions. The summary plan is the outline for the full service plan, so Service Assistant builds every step from it, and the quality of your grounding sources shapes the whole plan.
- All capabilities appear as collapsible cards in the component feed.
- Service Assistant is grounded in the component feed. It has the context of the full service plan, the chat between the service rep and Service Assistant, and any other capabilities surfaced in the component. Service reps can use the chat to ask about information from the other capabilities.
- Service reps use the agent chat to ask questions, run actions, and work through plan steps with Service Assistant.
- In Lightning App Builder, you can customize the component for case, messaging, and voice. You can change the header to match your company's terminology, and the header also shows in each plan step. You can set the maximum height of the component from 500 to 1,000 pixels, and the default is 640 pixels. You can also turn off auto-scroll, which scrolls reps to the latest step by default, by deselecting Auto-Scroll to New Messages. You can't change colors, fonts, or other labels, or replace the component with a custom Lightning web component. See [Customize Service Assistant Component](https://help.salesforce.com/s/articleView?id=service.sp_comp_customize.htm&release=264.0.0&type=5 "Adjust component height and automatic feed scrolling on case, messaging, and voice record pages for dynamic plans.").
- The service plan card isn't fixed in the component. It's embedded in the feed and can appear anywhere in it, and you can't pin it to the top. For example, if a service rep asks questions in the chat before the service plan card appears, the feed history starts and the plan card appears after those items. If you turn on Case Catch-Up & Insights or Service Replies, those cards can appear before the service plan card.
- The service plan steps don't include context from other capabilities. The plan operates independently of the capabilities in the component.
- What happens when a record is done depends on the channel. Closing a case doesn't end the service plan. Service Assistant and the agent chat stay available until the case is deleted. For dynamic plans, if a grounded case field or record is updated, Service Assistant can propose new steps. Service reps can complete wrap-up tasks in the chat. When a messaging session ends, the service plan ends. Service Assistant and the chat box stay available for about 24 hours so service reps can complete wrap-up tasks such as asking for a summary, drafting a follow-up email, asking knowledge questions, running actions, or getting general help using the chat. In all cases, posts remain saved in the component feed.

Find more complete details in these articles.

- [Service Plans](https://help.salesforce.com/s/articleView?id=service.sp_plans.htm&language=en_US)
- [Service Plan UI and Agent Capabilities](https://help.salesforce.com/s/articleView?id=service.sp_plan_ui_capbilites.htm&language=en_US)
- [Agent Chat for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&language=en_US)

## Plan Generation and Behavior

- By default, Service Assistant generates the summary plan when the record loads, not when the case or messaging session is created. The summary plan can take up to 1 minute to appear. For dynamic plans, status indicators let service reps know that Service Assistant is working. For case, the component shows "Service Assistant is working on it…" while the summary generates. For messaging and voice, it shows "Service Assistant is listening…" until Service Assistant identifies the issue, and then "Service Assistant is working on it…". See [Status Indicator Behavior for Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp_status.htm&release=264.0.0&type=5 "Review when the Service Assistant component shows status indicators that let service reps know Service Assistant is active.").
- By default, service reps start the plan by selecting **Draft Plan** for a guidance plan or **Start Plan** for a dynamic plan. After a service rep starts the plan, full plan generation can take up to 2 minutes. For dynamic plans, you can customize this behavior. For case, you can skip the plan summary and start plans automatically. For messaging, you can choose a plan speed: Standard, Faster, or Fastest. Voice plans always start automatically. See [Customize Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_dp_customize.htm&release=264.0.0&type=5 "Customize when dynamic plans start and how they update when there's new information for the record.").
- The plan follows the order of the summary plan. If a service rep answers a later step's question while working an earlier step, the plan doesn't skip ahead. The steps still appear in the summary order. This behavior is expected.
- For messaging sessions, the summary plan can be long and detailed, sometimes more than 8 bullet points. This behavior is expected.
- Any chat message that a service rep enters before the summary plan generates isn't factored into plan generation or into the plan after it starts. A service rep advances the plan by clearly stating that a step is complete. Informational questions in the chat don't mark a step as complete, so Service Assistant keeps the current step in place. For example, if the first step is to verify the customer's identity and the service rep asks, "How do I verify this customer's identity?", that's an informational question. Service Assistant doesn't treat the step as done, so it keeps the first step in place. If the service rep instead enters, "I verified the customer's identity," that response reflects a completed step, so Service Assistant factors it in and generates the next step.
- For dynamic plans, Service Assistant is an active agent that monitors the entire lifecycle of the record and updates the plan steps in real time.
- For cases, how Service Assistant handles a case update depends on the type of update.
    - A new case email regenerates the current plan step in real time. This behavior is on by default. The updated step shows automatically, with no status indicator.
    - By default, Service Assistant tracks updates to grounded case fields and comments but doesn't regenerate the current step. It incorporates the data when it creates the next step, after the current step is complete. To regenerate the current step when a grounded case field is updated or a comment is added or edited, turn on Update Plans with Case Signals. See [Customize Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_dp_customize.htm&release=264.0.0&type=5 "Customize when dynamic plans start and how they update when there's new information for the record.").
    - Case feed updates never regenerate the current step. Service Assistant applies the data to the next step.
- For messaging sessions, Service Assistant generates new plan steps only when a new message comes in.
- For messaging sessions and voice calls, if the record doesn't meet your eligibility criteria, service reps see an error message in the component and the plan doesn't start. The "Service Assistant is listening…" indicator keeps showing by default so reps know Service Assistant is still active. See [Service Plan Eligibility Criteria](https://help.salesforce.com/s/articleView?id=service.sp_eligibility_reference.htm&release=264.0.0&type=5 "Eligibility criteria determine which cases, messaging sessions, and voice calls get a service plan. Set the criteria in an autolaunched flow, and learn what service reps see when a record is or isn't eligible.").
- For voice calls, the plan starts automatically. Unlike case and messaging processing, voice processing doesn't show a summary plan or a Start Plan button. When the transcript contains enough context for Service Assistant to identify the issue, it assigns a subagent and generates the first step right away. Service Assistant then generates new plan steps as new transcript segments come in.
- Service Assistant keeps monitoring the record after the first plan generates, so it adapts as the customer's intent changes.
    - Service Assistant assigns a subagent to the record based on the customer's original intent and grounds the plan in that subagent and its sources, such as knowledge articles.
    - When the customer's intent changes mid-plan, Service Assistant detects the new intent and can switch to another subagent to guide resolution.
    - When the second subagent resolves the new intent, Service Assistant switches back automatically to the originally assigned subagent.
    - Sometimes Service Assistant doesn't switch back automatically. The service rep uses the chat to redirect it, such as "Let's go back to the original issue."
- Service Assistant applies built-in guardrails when a customer's request doesn't clearly match one of your subagents. For an ambiguous request, Service Assistant doesn't answer or run actions. It tells the service rep to ask the customer for more details. For an off-topic request, Service Assistant responds only to general greetings and questions about its capabilities, and then redirects the conversation to your subagents. These guardrails don't appear in Agentforce Builder, and you can't edit or configure them. See [Service Assistant Agent Template](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&release=264.0.0&type=5 "The Service Assistant agent template comes with preconfigured components that Service Assistant uses to process case, messaging, and voice records.").

Find more complete details in these articles.

- [Service Plans](https://help.salesforce.com/s/articleView?id=service.sp_plans.htm&language=en_US)
- [Service Plan Record Processing](https://help.salesforce.com/s/articleView?id=service.sp_plan_processing.htm&language=en_US)
- [Grounding with Record Data](https://help.salesforce.com/s/articleView?id=service.sp_record_data.htm&release=264.0.0&type=5 "Service Assistant grounds in record data to identify customer issues, assign subagents, and build service plans for cases, messaging sessions, and voice calls.")
- [Customize Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_dp_customize.htm&release=264.0.0&type=5 "Customize when dynamic plans start and how they update when there's new information for the record.")
- [Service Plan Eligibility Criteria](https://help.salesforce.com/s/articleView?id=service.sp_eligibility_reference.htm&language=en_US)

## Grounding Behavior

Cases

- Service Assistant monitors the entire case lifecycle and grounds the plan in your case data through Service AI Grounding.
- You select the fields and objects to ground on. The subject and description are required, and they're the only data Service Assistant uses to assign a subagent to the record. The summary plan and full service plan are grounded in content from all grounding fields and objects you set, in addition to subagent instructions and knowledge articles.
- Existing Service AI Grounding configurations work as is for both guidance plans with chat and dynamic plans. Dynamic plans use the data more intelligently to generate real-time step updates.
- Service plans aren't grounded in the content of Case Catch-Up & Insights.
- When the plan is grounded on case emails, Service Assistant checks for new emails and updates the current in-progress step. By default, real-time updates to the current step apply only to case emails. Case comments, the case feed, and other Service AI Grounding fields apply to the next step, not the current one. You can turn on Update Plans with Case Signals to also regenerate the current step when a grounded case field is updated or a comment is added or edited. Case feed updates never regenerate the current step. See [Customize Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_dp_customize.htm&release=264.0.0&type=5 "Customize when dynamic plans start and how they update when there's new information for the record.").
- To include related record data, such as the Account or Contact associated with the case, use related record grounding. See [Grounding with Related Record Data (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_rrg.htm&release=264.0.0&type=5 "Ground Service Assistant in data from related records to provide more contextual and detailed service plans.").

Messaging Sessions

- Service Assistant starts on a messaging session only when all of these conditions are met.
    - The session owner is a human service rep. If the owner is a queue or a bot, Service Assistant doesn't process the record or generate the summary plan.
    - The session meets your eligibility criteria.
    - The conversation contains enough context for Service Assistant to identify the issue.
- Service Assistant monitors the entire session lifecycle until the session ends. All service plan steps are generated based on the context of each message in the chat.
- By default, Service Assistant draws context only from the active session and the transcript.
    - Service Assistant doesn't access previous sessions, even when they're linked to the same conversation record.
    - Service Assistant processes only text, not file uploads, images, or choice responses.
    - To bring in related record data, use related record grounding. Both service reps and the ServicePlanner User need access to every field and object you add. Updates to related record data apply to the next step, not the current one. See [Grounding Messaging Service Plans with Related Records (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_rrg_msg.htm&release=264.0.0&type=5 "Learn how to use related records as a grounding source for Service Assistant for Messaging to create more contextual and detailed plan steps.").
- Specific permissions are required for Service Assistant for Messaging. See [Service Assistant for Messaging Permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions_messaging.htm&language=en_US).
    - The ServicePlanner User (agent user) requires app and object access to the Messaging Session object through an Agent Messaging Access custom permission set.
    - Service reps have access to a service plan for a messaging session with the Service Planner User permission set.
    - Service reps, the ServicePlanner User, and the Salesforce admin require access to the Messaging Session eligibility flow through a Messaging Eligibility Flow Access custom permission set. The eligibility flow doesn't run using the ServicePlanner User's Run Flows app permission.

Voice Calls

- Service Assistant starts on a voice call only when all of these conditions are met.
    - The Voice Call record owner is a human service rep. If the record is owned by any other user, Service Assistant doesn't process the record or generate a plan.
    - The voice call meets your eligibility criteria.
    - The transcript contains enough context for Service Assistant to identify the issue. There's no standard threshold for the number of messages needed to start the service plan.
- Service Assistant monitors the entire call lifecycle until the call ends. All service plan steps are generated based on the context of each new transcript segment.
- By default, Service Assistant grounds only on the voice call transcript. It doesn't automatically access related records attached to the voice call, such as an associated Contact or Account.
    - Service Assistant accesses the transcript only when the component is installed on the Voice Call record page. It can't access the transcript from other record pages, such as Case or Account.
    - To bring in related record data, use related record grounding. Both service reps and the ServicePlanner User need access to every field and object you add. Updates to related record data apply to the next step, not the current one. See [Grounding Voice Service Plans with Related Records (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_rrg_vc.htm&release=264.0.0&type=5 "Learn how to use related records as a grounding source for Service Assistant for Voice to create more contextual and detailed plan steps.").
- Specific permissions are required for Service Assistant for Voice. See [Service Assistant for Voice Permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions_voice.htm&release=264.0.0&type=5 "Review the permissions required to access and use features specific to Service Assistant for Voice.").
    - The ServicePlanner User (agent user) requires app and object access to the Voice Call object through an Agent Voice Access custom permission set.
    - Service reps have access to a service plan for a voice call with the Service Planner User permission set.
    - Service reps, the ServicePlanner User, and the Salesforce admin require access to the voice call eligibility flow through a Voice Call Eligibility Flow Access custom permission set. The eligibility flow doesn't run using the ServicePlanner User's Run Flows app permission.

Find more information in these articles.

- [Service Plan Record Processing](https://help.salesforce.com/s/articleView?id=service.sp_plan_processing.htm&language=en_US)
- [Grounding with Record Data](https://help.salesforce.com/s/articleView?id=service.sp_record_data.htm&type=5&language=en_US)
- [Grounding with Related Record Data (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_rrg.htm&release=264.0.0&type=5 "Ground Service Assistant in data from related records to provide more contextual and detailed service plans.")

Knowledge Grounding

- There are no changes to setup or permissions for knowledge grounding in the new experience. For customers with an active Service Assistant agent before July 21, 2026, your Adaptive Document Library configuration works as is.
    - No additional permissions or changes to your permissions configuration are required.
    - Your single data library can be assigned to multiple agents.
    - You can create multiple data libraries and assign them to different agents.
    - A single library can be used for Service Assistant for Case and Messaging.
    - Service Assistant supports all Agentforce Data Library types. The configuration guidelines in this documentation cover the Knowledge data type.
- When you set up Knowledge for the Adaptive Document Library, the ServicePlanner User's custom permission set needs Read and View access to every data category that an article is assigned to, not just the data categories you select in the Adaptive Document Library. If Service Assistant can't access a data category that's assigned to an article, the article doesn't surface in the plan. Grant the agent user access to all data categories in your knowledge base.
- Citations are shown differently in guidance and dynamic plans. In guidance plans, all citations appear in a single Sources section at the bottom of the component, and an article used in multiple steps keeps the same citation number. In dynamic plans, steps are created in real time as each step is presented to the service rep, and each step has its own Sources section, so the same article can appear under a different citation number from one step to the next.
- If a knowledge article cited in a service plan is deleted after the plan is drafted, behavior depends on the plan type. In guidance plans, the citation number is removed from the step and the article is removed from the Sources section, but the content already in the steps stays. If the rep redrafts the plan, that content is omitted. In dynamic plans, this behavior doesn't apply because reps can't restart a dynamic plan. The content from the deleted article stays cited in the existing steps, and no new steps are created from it.
- If a knowledge article cited in a service plan is archived after the plan is drafted, behavior depends on the plan type. In guidance plans, the citation and article stay listed. If the rep redrafts the plan, the citation is removed from the step and the Sources section, and the steps originally created from that article are removed. In dynamic plans, the existing steps and citations stay in the plan, and no new steps are created from the archived article.

Find more complete details in these articles.

- [Grounding Service Assistant with Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_knowled_topics.htm&language=en_US)
- [Best Practices for Grounding Service Assistant in Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_knowledge_practices.htm&language=en_US)
- [Set Up Knowledge Grounding](https://help.salesforce.com/s/articleView?id=service.sp_ka_setup.htm&language=en_US)

## General Feature Considerations

Data Handling and Accuracy Issues

- Information from multiple pieces of data, such as different order numbers, can be blended.
- Incorrect responses are occasionally returned, such as prompting for identity verification instead of showing order details.
- Service Assistant processes only text. For case, it uses text from case emails, case comments, and the case feed, and it doesn't use PDFs, images, or other attachments. For messaging, it doesn't process file uploads, images, or choice responses.
- For Service Assistant for Voice, a voice call transfer sometimes fails because Service Assistant incorrectly treats the call transfer as a case escalation and can't locate the case.
- For Service Assistant for Voice, poor transcriptions can lead to incorrect values being extracted from voice call records for agent action inputs. Turn on Require user input for action inputs to allow reps to review and correct these values before execution.
- For Service Assistant for Voice, if your transcription provider drops words, introduces errors, or delivers text in large delayed batches, the plan can be less accurate or less timely, and an action might not surface as a step. See [Service Assistant Record Processing](https://help.salesforce.com/s/articleView?id=service.sp_plan_processing.htm&release=264.0.0&type=5 "Learn how Service Assistant processes record data to create service plans.").

Technical and Performance Issues

- Permission error messages intermittently display and expose a session ID, such as: "It seems there was an issue accessing the information needed to provide a detailed response. This might be due to restricted access to certain resources. I recommend reaching out to your system administrator or support team to ensure you have the necessary permissions to access the required information. Let me know if there is anything else I can assist you with! (Session ID: 019e0412-8a4e-73cd-ae48-c6bbb3f87f06)"
- For Service Assistant for Voice:
    - Service Assistant isn't available for outbound calls from Salesforce Voice (Native Voice).
    - When a call transfers to a second rep, the second rep can continue the customer conversation but loses the Service Assistant context built during the first rep's portion of the call. This results in less informed guidance from Service Assistant until the context rebuilds.
    - Multi-digit numbers can be repeatedly requested because underlying transcription services split them across multiple utterances.

User Experience and Rep Interface Issues

- Service reps can be incorrectly addressed as the customer during interactions.
- Service Assistant can fail to move to the next step and give vague responses after an action completes. Service reps can move the plan forward manually by stating "Go to the next step" or similar language.

Multiple Agents

- To route records to different agents, start from the prebuilt flow templates available in Flows Setup for your record type. Alternatively, build an autolaunched flow that receives an input variable with the record ID and returns an output variable with the API name of the agent to assign. The templates already include both variables. If you build the flow from scratch, create both variables.
- Each template has starter routing criteria that you modify to match your agents.
    - Assign Service Assistant Agent to Case routes by case origin: Web, Email, or Phone.
    - Assign Service Assistant Agent to Messaging Session routes by messaging channel: SMS or Enhanced Chat.
    - Assign Service Assistant Agent to Voice Call routes by call direction: Inbound or Outbound.
- Records that don't meet your routing criteria, or whose assigned agent is inactive, are routed to the default agent.
- Define your assignment conditions in the Outcome properties of the decision element. Route records by conditions such as record type, record origin, related records, and custom fields.
- Set a default agent in the Set Up Your Agent Assignment section of the Setup page. This step is required even when you use only one agent. All records that meet your eligibility criteria are assigned the default agent.
    - If you created an agent before June 30, 2025, that agent is set as the default automatically.
    - The same default agent can be used across objects.
    - Assign only a default agent. Creating and assigning a multi-agent routing flow isn't mandatory. Use a routing flow only when you want to route specific agents to specific records. The single agent is assigned to all records that meet your eligibility criteria.
    - Don't use your eligibility flow for the multi-agent routing flow.
    - Every object requires its own multi-agent routing flow.
- When you first set up Service Assistant, create one agent and test it as the default agent to confirm the basic functionality. Then create multiple agents and build your flow. If you have multiple agents but don't set up a flow, the default agent is used for every record that meets your eligibility criteria.

Find more details in these articles.

- [Multiple Agents in Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&language=en_US)
- [Set Up Multiple Agents](https://help.salesforce.com/s/articleView?id=service.sp_ma_setup.htm&language=en_US)

Agent Actions

- Standard and custom Agentforce actions are supported. There aren't prebuilt actions for Service Assistant.
- How actions run depends on the plan type. In guidance plans for cases, actions run only when a service rep asks for them through the chat. In dynamic plans for cases and messaging sessions, Service Assistant surfaces actions automatically as steps in the service plan. Reps can also use the agent chat to request actions on demand, such as drafting an email.
- When you reference an action in subagent instructions, use the action label, not the API name. The API name causes errors that prevent plan generation.
- To use record data in an action, add the currentRecordId context variable to your action's inputs. Create this variable manually. See [Grounding with Context Variables](https://help.salesforce.com/s/articleView?id=service.sp_cv.htm&language=en_US).
- After an action completes, Service Assistant can pause instead of moving to the next step. To prevent this behavior, tell the agent to proceed in the subagent instructions. For example: "After the travel record details are provided, immediately go to the next step."
- Action output data isn't currently used to ground later steps.
- All actions run under the ServicePlanner User's permissions. Grant the ServicePlanner User access to all Apex classes, flows, objects, and fields that the action relies on.
- Actions that run automatically are unmetered. If a service rep runs an action manually or asks to run an action through the chat, the service rep needs the [Unmetered User Based AI permission](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&language=en_US).

See [Grounding Service Assistant with Agent Actions](https://help.salesforce.com/s/articleView?id=service.sp_actions.htm&language=en_US).

## Capabilities Considerations

Service Assistant supports capabilities that extend its resolution assistance beyond a service plan. The capabilities are optional. They appear alongside the service plan and are independent of the service plan. This independence means that Service Assistant doesn't have the context of a capability's output, and a capability has no context of the plan steps. Service Assistant isn't grounded in Service Replies, Conversation Catch-Up, or the content of Case Catch-Up & Insights.

Case Catch-Up & Insights (Case only)

- Gives service reps a 360-degree view of the customer and case in one card, including a case health score from 0 to 100.
- It's standalone. It requires only that Service Assistant for Case is turned on and the component is on the case record page. It works with guidance and dynamic plans.
- The card is generated once, the first time a rep opens the case, and doesn't refresh. Its content is based on the permissions of that first rep.

Find more details in these articles.

- [Case Catch-Up & Insights](https://help.salesforce.com/s/articleView?id=service.sp_ccui.htm&language=en_US)
- [Case Catch-Up & Insights Prompt Templates](https://help.salesforce.com/s/articleView?id=service.sp_ccui_pt.htm&language=en_US)
- [Set Up Case Catch-Up & Insights](https://help.salesforce.com/s/articleView?id=service.sp_ccui_setup.htm&language=en_US)

Service Replies (Messaging only)

- Gives service reps AI-suggested replies during active messaging sessions. The replies appear as cards alongside the service plan.
- It uses the same configuration and permissions as the general Service Replies feature. Replies start with the customer's first message, before any plan steps appear.
- Replies and plan steps don't share context. But when a rep posts a reply, it becomes part of the transcript that Service Assistant grounds on.

Find more details in these articles.

- [Service Replies for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_sr.htm&language=en_US)
- [Set Up Service Replies for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_sr_setup.htm&language=en_US)

Conversation Catch-Up (Messaging and Voice)

- Shows reps an AI-generated summary card of an active messaging session or voice call when they join it, such as by accepting a transfer or a session from a bot or queue.
- It's standalone, but it requires the Work Summaries User and View Conversation Catch-Up permission sets. A messaging conversation needs at least 10 text-based messages, which Service Assistant checks only once when the rep joins.
- The summary isn't used to ground plan steps, and the card isn't translated.

See [Set Up Conversation Catch-Up for Service Assistant (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_ccu_setup.htm&release=264.0.0&type=5 "Set up Conversation Catch-Up to give service reps an AI-generated summary of an in-progress messaging session or voice call when they join the session or call.").

## Translation

Service Assistant for Case translates guidance plans. For agents in the new Agentforce Builder, Service Assistant also translates dynamic plans for case, messaging, and voice. See [Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation.htm&release=264.0.0&type=5 "Learn how and when Service Assistant translates dynamic plans."). For guidance plan translation, see [Service Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_translation_setup.htm&type=5&language=en_US).

- Dynamic plan translation is available only for agents in the new Agentforce Builder, whether you migrate a legacy agent to the new builder or create an agent in the new builder using the agent template.
- Service Assistant uses the language of the rep who starts the plan if it's an allowed language. Otherwise, it uses the Agent Default Language.
- The plan has one language at a time for all reps. It changes only when a rep with a different allowed language sends a message in agent chat.
- The plan summary always shows in English.