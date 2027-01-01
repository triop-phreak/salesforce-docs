---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 146e005bec5a2982e96008ce4fa7f4c2b627e4aa31d7ca3dcaea6fbba5ceacf5
title: Service Assistant Agent Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 255cb06e7cf1594dd019612f3b51fa17bbd772bb2c6bcbb53c3b4f7a5816e0b1
description: The Service Assistant agent template comes with preconfigured components that Service Assistant uses to process case, messaging, and voice records.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Service Assistant Agent Template

The Service Assistant agent template comes with preconfigured components that Service Assistant uses to process case, messaging, and voice records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <a name="sp_template__image_scz_pgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_template__image_scz_pgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case, Messaging, and Voice</td>

        </tr>
      </tbody>
    </table>

The Service Assistant template comes with preconfigured components that help Service Assistant process records and help your service reps resolve issues. These include an agent user, variables, agent-level system instructions, an agent router, and a default model. The template doesn't include any subagents, actions, or knowledge grounding. You add those in Agentforce Builder.

The agent-level system instructions are the main instructions that Service Assistant gets each time it builds a plan for a service rep. They tell the agent to use Service Assistant's own reasoning instructions. Each time Service Assistant builds a plan, it reviews the record details, conversation history, and relevant knowledge, so the steps are grounded in that specific record. These instructions apply to every subagent. The agent router has its own separate instructions. Service Assistant uses its own prebuilt logic for record resolution, using the instructions at the agent level and in the agent router.

The template sets two separate models. Your subagents use the default model, GPT 5.6 Luna. The agent router uses a different model, GPT 5.5, to route each record to the right subagent. You configure each model on its own, so changing the default model doesn't change the router's model, and changing the router's model doesn't change the default model.

Setting up your subagents, instructions, actions, and other agent assets works the same as it does for any other agent in Agentforce Builder. Review the preconfigured components so that you know which ones to leave as they are and which ones to tailor. Leave the custom variables, the agent-level system instructions, and the agent router as they are. Tailor the default model, language settings, subagents, and data to your use cases and workflows.

Keep in mind all documentation assumes you understand  the basics of the new Agentforce Builder and Agent Script. See [Explore the New Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_tour.htm&type=5&language=en_US) and [Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-script.html).

- [Agent Details](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&release=264.0.0&type=5)
- [System Messages](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&release=264.0.0&type=5)
- [Variables](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&release=264.0.0&type=5)
- [Agent-Level System Instructions](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&release=264.0.0&type=5)
- [Language Settings](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&release=264.0.0&type=5)
- [Default Model and Router Model](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&release=264.0.0&type=5)
- [Subagents](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&release=264.0.0&type=5)
- [Agent Router](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&release=264.0.0&type=5)
- [Data](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&release=264.0.0&type=5)

## Agent Details

The default agent template is named Agentforce Service Assistant, and its agent user is named ServicePlanner User. When you select the template, Agentforce Builder prompts you to name the agent and select an agent user.

For the agent name, enter any name. For the agent user, select one of these options based on your use case.

- **New User (recommended)**: Creates a ServicePlanner User and applies the full Service Assistant template, including the router, instructions, and variables.
- **Select User**: Reuses an existing Service Assistant agent user. Select this option when you want a new agent to share the permissions and setup of an existing agent. The template applies only the default user configuration and permissions. Subagents, instructions, and actions aren't added. To bring over the full agent configuration, run the migration tool instead.

You can use only a ServicePlanner User with this template. Other agent user types aren't supported because they lack the default Service Assistant user configuration, and you can't create the configuration manually.

All ServicePlanner agent users have this default configuration.

- Email: noreply@salesforce.com
- Username: ServicePlanner User
- Agent type: Service Assistant
- Profile: Einstein Agent
- User license: Einstein Agent
- Permission set license: Service Planner Access
- Permission sets: Service Planner Agent User and Agentforce\_Service\_Assistant Permissions

For a new agent user, the template assigns both permission sets automatically. Don't remove them. Agentforce\_Service\_Assistant Permissions is the default name. If you give your agent a specific name, the permission set name matches your agent name.

Agentforce Builder doesn't show an Agent Settings section for this template, which shows the default permissions and user configuration for the agent. To find the agent user that was created and assigned to the template, open the agent user's record in Setup. The user name is in the format of agentforce\_service\_assistant@00dub000000sznp867259547.ext, where agentforce\_service\_assistant is the name you provided when you created the agent.

## System Messages

Configurable system messages, such as welcome and error messages, don't apply to Service Assistant. Instead, Service Assistant shows its own built-in status indicators and error messages to service reps during the service plan workflow.

**Status indicators**

Status indicators work like a welcome message and let reps know what Service Assistant is doing. They appear in the component automatically after a record meets your eligibility criteria, and they stay visible while Service Assistant processes the record. What status indicators show and when depends on the record type.

Service Assistant for Case shows one status indicator: "Service Assistant is working on it…". It appears in these scenarios:

- A rep opens an eligible case.
- A rep selects Start Plan.
- Service Assistant returns an action or a rep confirms an action.

Service Assistant for Messaging and Voice shows two status indicators.

- "Service Assistant is listening…" appears when a rep accepts a messaging session or voice call. It lets reps know that Service Assistant is monitoring the chat messages or call transcript to identify the issue.
- "Service Assistant is working on it…" appears after Service Assistant identifies the issue, while the plan generates.

All status indicator messages appear automatically, and you can't edit or configure them. Find more details about status indicators in [Service Assistant Status Indicators](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp_status.htm&type=5&language=en_US).

**Error messages**

Service Assistant shows its own error messages for some failures. For example, when a rep opens a case that doesn't meet your eligibility criteria, the rep sees an ineligibility error message. Find more details about error messages in [Service Assistant Error Messages](https://help.salesforce.com/s/articleView?id=service.sp_troubleshooting_and_error_messages.htm&type=5&language=en_US).

## Variables

Variables give Service Assistant the information it needs to reason about a record and provide resolution guidance as the record updates and evolves. The template includes standard and custom variables.

**Standard variables**

Standard variables store details about the record, the customer, and the conversation, such as IDs and language. Add standard variables to your actions as needed.

- **EndUserId**: Stores the ID of the messaging end user. Also called MessagingEndUser Id.
- **RoutableId**: Stores the ID of the messaging session. Also called MessagingSession Id.
- **ContactId**: Stores the contact for the messaging end user. Also called MessagingEndUser ContactId.
- **EndUserLanguage**: Stores the language of the messaging end user. Also called MessagingSession EndUserLanguage.
- **VerifiedCustomerId**: Stores the ID of the verified customer.
- **currentRecordId**: The ID of the record on the user's screen. It may not relate to the user's input. Only use this if the user input mentions 'this', 'current', 'the record', etc. If in doubt, don't use it.

**Custom variables**

Custom variables are specific to Service Assistant. Most of them start with **SRA\_**. They determine how Service Assistant understands the issue, routes it to the right subagent, and builds a plan that helps the rep resolve it.

The agent-level system instructions and the agent router already use most custom variables. **SRA\_runtimeConversationHistory** and **BackendEventMessagePrefix** aren't part of those instructions, but Service Assistant uses them to reason about the record during a service plan.

Leave the custom variables as they are. They provide only Service Assistant's reasoning logic and don't affect your actions. If you edit them, you're responsible for testing and validating your changes.

- **SRA\_systemInstructions**: Loads the instructions that guide how the agent reasons and responds to help service reps resolve customer issues.
- **SRA\_runtimeGroundingData**: Loads the record data that the agent uses as context to create each response. For cases, the record data includes the subject and description by default. For messaging sessions and voice calls, the record data includes the live transcripts by default.
- **SRA\_runtimeRelatedRecordContext**: Loads the related record data that the agent uses as context for each response for a messaging session or voice call. Data includes the fields and objects set in the customizable prompt templates and flows for each object.
- **SRA\_runtimeContextEntity**: Loads the record type where the agent is running: Case, MessagingSession, or VoiceCall.
- **SRA\_runtimeKnowledgeChunk**: Loads the knowledge content that Service Assistant uses as context to create each response. The grounding data, conversation history, and plan progress determine what content is retrieved.
- **SRA\_runtimeConversationHistory**: Loads the Agent Chat conversation history that the agent uses as context for each response.
- **BackendEventMessagePrefix**: Checks for record updates while Service Assistant waits for a rep to complete a step or confirm an action.
- **Adaptive\_ConversationHistory**: Loads the conversation history when the record page opens and a plan starts. This includes any chat messages sent before the plan started. Service Assistant uses the conversation history as context for each response.

## Agent-Level System Instructions

The agent-level system instructions are the main instructions that Service Assistant gets each time it builds a plan for a service rep. They give the agent its standard reasoning logic for how to behave as an assistant for service reps. The logic covers how to read the record and conversation, how to reason about the issue, and how to build and update a plan as reps work the record. These instructions apply to every subagent, and they work alongside the instructions that you write for each subagent. The agent router has its own separate instructions.

The instructions don't contain fixed text. They're built from Service Assistant variables that pass the core instructions, record data, related record data, conversation history, record type, and knowledge content to the agent, in the order that this script shows. Don't edit the agent-level system instructions. Service Assistant relies on them to process each record. If you edit them, you're responsible for testing and validating your changes.

```
system:
    strip_salesforce_instructions: True
    instructions: |
        {!@variables.SRA_systemInstructions}

        #### Context State:
        {!@variables.SRA_runtimeGroundingData}

        {!@variables.SRA_runtimeRelatedRecordContext}

        =============================
        Context Data Section
        =============================
        <{{DATA_TAG}}>

        #### Conversation History:
        {!@variables.Adaptive_ConversationHistory}

        #### Context Entity:
        {!@variables.SRA_runtimeContextEntity}

        </{{DATA_TAG}}>

        <PROCEDURAL_INSTRUCTION> {!@variables.SRA_runtimeKnowledgeChunk} </PROCEDURAL_INSTRUCTION>
```

The `strip_salesforce_instructions: True` setting tells the agent to use these instructions instead of the generic default instructions that Salesforce provides for other agents. Because Service Assistant supplies its own instructions, the agent builds each plan from the information in the script.

The system instructions pull record information into the plan steps through variables.

- **SRA\_systemInstructions**: Loads the instructions that guide how the agent reasons and responds to help service reps resolve customer issues.
- **SRA\_runtimeGroundingData**: Loads the record data that the agent uses as context to create each response. For cases, the record data includes the subject and description by default. For messaging sessions and voice calls, the record data includes the live transcripts by default.
- **SRA\_runtimeRelatedRecordContext**: Loads the related record data that the agent uses as context for each response for a messaging session or voice call. The data includes the fields and objects set in the customizable prompt templates and flows for each object.
- **Adaptive\_ConversationHistory**: Loads the conversation history when the record page opens and a plan starts. This includes any chat messages sent before the plan started. Service Assistant uses the conversation history as context for each response.
- **SRA\_runtimeContextEntity**: Loads the record type where the agent is running: Case, MessagingSession, or VoiceCall.
- **SRA\_runtimeKnowledgeChunk**: Loads the knowledge content that Service Assistant uses as context to create each response. The grounding data, conversation history, and plan progress determine what content is retrieved.

## Language Settings

Service Assistant generates dynamic plans in the agent's Default Language, as set in the Language Settings section of Agentforce Builder. It then translates each plan into the service rep's preferred language if that language is one of the Allowed Languages. If it isn't, the plan stays in the agent's Default Language.

The rep's preferred language comes from the language set in their Salesforce user settings. It doesn't depend on the language that the customer or the rep types in a chat. Adaptive Language Mode (Beta) isn't supported for Service Assistant.

To make sure Service Assistant always responds in the service rep's language, add the Agent Script setting that enforces it. The template doesn't include this setting yet, so you add it manually. This is a temporary limitation.

In the agent's Agent Script, add additional\_parameter\_\_enforce\_end\_user\_language: True to the config block, after the description line. Find more details about translation in [Service Assistant Translation](https://help.salesforce.com/s/articleView?id=service.sp_translation_ov.htm&type=5&language=en_US).

```
config:
    developer_name: "AgentforceServiceAssistant"
    agent_type: "ServicePlanner"
    agent_template: "service_planner_agent__ServicePlanner"
    agent_label: "Agentforce Service Assistant"
    description: "Help your customer service representatives resolve cases faster with an AI-generated list of suggested resolution steps grounded in your organization's policies and practices."
    additional_parameter__enforce_end_user_language: True
```

## Default Model and Router Model

The template uses two separate models. Your subagents use the default model, GPT 5.6 Luna. You can see it in Agentforce Builder under Default Model Configuration. Change the default model to fit your use cases and the workflows where it works best. To use a different model for a single subagent, customize that subagent.

The agent router uses its own model, GPT 5.5, to route each record to the right subagent. Changing the default model doesn't change the router's model, and changing the router's model doesn't change the default model. HyperClassifier can't be used as the router's model. If you keep HyperClassifier, the router can send requests to the wrong subagent. The migration tool sets the router's model to HyperClassifier on agents that you migrate, so change the router's model to any other model after you migrate. We recommend GPT 5.5.

## Subagents

The template doesn't include any default subagents. Add your own subagents based on your business processes.

Create subagents that are specific to an issue type, such as "Return Request" or "Billing Dispute." Don't create one catch-all subagent that tries to handle every request, such as "Issue Resolution," "Resolve Case," or "Messaging Session." Write each subagent to outline your service processes and standards for a particular issue.

Service Assistant uses the subagent to categorize the record based on the issue found in the record details, chat session, or transcript, and to decide which instructions apply. Broad subagents lead to less accurate plans. Find more details about how Service Assistant uses record details to assign a subagent in [Grounding with Record Data](https://help.salesforce.com/s/articleView?id=service.sp_record_data.htm&type=5&language=en_US).

Find more details about creating subagents in [Grounding Service Assistant with Subagents](https://help.salesforce.com/s/articleView?id=service.sp_topics_start.htm&type=5&language=en_US).

## Agent Router

The agent router has its own instructions, a description, and reasoning instructions. It doesn't include any actions. The router doesn't use the agent-level system instructions. Its instructions tell Service Assistant to classify the issue from the record context. The context comes from three variables: the record data (SRA\_runtimeGroundingData), the conversation history (Adaptive\_ConversationHistory), and the record type (SRA\_runtimeContextEntity).

```
start_agent agent_router:
    system:
        strip_salesforce_instructions: False
        instructions: |
            Classify the topic using the full conversation context below—the latest user message alone is intentionally generic. Base the topic on the transcript, the conversation history, and the context entity, not just the newest message.

            #### Context State:
            {!@variables.SRA_runtimeGroundingData}

            #### Conversation History:
            {!@variables.Adaptive_ConversationHistory}

            #### Context Entity:
            {!@variables.SRA_runtimeContextEntity}
    label: "Agent Router"
    description: "Welcome the user and route to the correct subagent based on conversation history and the user's intent."
    model_config:
        model: "model://sfdc_ai__DefaultGPT55"
    reasoning:
        instructions: ->
            | Select the best subagent to handle the request based on conversation history and the user's intent.
```

Service Assistant uses its own prebuilt logic for record resolution, using the instructions at the agent level and in the agent router.

The description and reasoning instructions tell Service Assistant to route the record to the right subagent based on the conversation history and the user's intent, which refers to the issue that the customer needs help with.

- **Description**: Welcome the user and route to the correct subagent based on conversation history and the user's intent.
- **Reasoning instructions**: Select the best subagent to handle the request based on conversation history and the user's intent.

Don't modify the default router instructions, description, or reasoning instructions. Service Assistant relies on them to match each record to the right subagent. If you change them, Service Assistant can route records incorrectly or give your reps inaccurate resolution guidance. You're responsible for testing and validating any changes.

The router uses its own model, GPT 5.5. HyperClassifier can't be used as the router's model.

**Built-in guardrails**

As part of its general processing, Service Assistant also applies built-in guardrails when the customer's request doesn't clearly match one of your subagents. They keep Service Assistant focused on the issue at hand and make sure it uses only your subagents and data library to provide clear, grounded responses. These guardrails don't appear in Agentforce Builder, and you can't edit or configure them.

- **Ambiguous requests**: When a customer's request is too vague to match a subagent, Service Assistant doesn't answer the question or run any actions. It tells the service rep to ask the customer for more details and to focus on the most important concern first.
- **Off-topic requests**: When a customer asks about something that isn't related to the subagent that's currently assigned, Service Assistant doesn't answer general knowledge questions. It responds only to general greetings and questions about its capabilities, and then redirects the conversation to the subagents that you've defined.

## Data

Service Assistant grounds its plans and responses in your knowledge data. It runs a new search at each new step and whenever a service rep sends a message in the agent chat. The **SRA\_runtimeKnowledgeChunk** variable retrieves the content, and the grounding data, conversation history, and plan progress determine what content it retrieves. Service Assistant uses that content as context for the step or response.

Service Assistant supports all Agentforce Data Library types. Knowledge Data is the recommended data type, and you can also build custom retrievers based on your use cases. You can attach only one data library to the agent at a time, and that library can be only one type. This limit doesn't apply to libraries that you add to subagents.

In addition to the agent's data library, you can ground a subagent in content that's specific to its issue type. To do that, add custom knowledge actions or a library, either Data Library Express (Beta) or Data Library, to the subagent. You can add as many as you need. When Service Assistant works on a record, it first searches the content attached to the matching subagent, based on the information on the record. It then uses the agent's data library as more general context from your entire library. Service Assistant automatically retrieves knowledge from all sources at each step, so you don't need to mention them in the subagent's instructions.

Service Assistant has no specific setup steps for data libraries, retrievers, or knowledge actions. Follow the general Agentforce guidance. If you ground Service Assistant in a custom knowledge action that uses a custom retriever, the agent user needs access to all the data model objects (DMOs) that were created for that retriever.

The template doesn't include a data library or any custom knowledge actions. Start with the agent's data library for broad coverage. Then add custom knowledge actions or a library to the subagents that need more specific content.

**Agentforce Data Library**

Attach a data library to the agent in the Data section of the agent editor to give all subagents a general search of your data, such as Knowledge Data. If you migrate an agent from the legacy builder, its data library stays attached and its configuration doesn't change. Find more details about data libraries in [Grounding with Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_knowled_topics.htm&type=5&language=en_US).

**Custom knowledge actions**

Add knowledge actions to a subagent to scope the subagent to specific knowledge articles. A custom knowledge action is a custom action that uses a retriever. The retriever sets the filtering logic, and you can use any individual retriever that you create in Data 360. Each knowledge action uses one retriever. Add multiple knowledge actions to a subagent to search multiple sources. For example, a refund subagent has a knowledge action that searches your refund policies, and an account subagent has a knowledge action that searches your account articles.

Creating a knowledge action follows the same guidelines and best practices as any other custom action. Create the action in Agentforce Builder to make it available only to that agent, or create it in the asset library to reuse it in multiple agents and subagents. Find more details about creating custom actions in [Create a Custom Retriever Action](https://help.salesforce.com/s/articleView?id=ai.data_library_retriever_action.htm&type=5&language=en_US) and [the considerations for custom actions](https://help.salesforce.com/s/articleView?id=ai.copilot_considerations.htm&type=5&language=en_US).

**Data Library Express (Beta)**

Data Library Express is an easier way to ground a subagent directly in files that relate to your agent, such as PDF, HTML, Markdown, and TXT files. You upload your files and Agentforce creates the retriever for you, so you don't need to create a retriever in Data 360 yourself. Express libraries support English text only. Use an [Agentforce Data Library](https://help.salesforce.com/s/articleView?id=ai.data_library_concept.htm&type=5&language=en_US) for larger libraries or content with images, complex tables, or graphics. Find more details about express libraries in [What Are Express Libraries? (Beta)](https://help.salesforce.com/s/articleView?id=ai.data_library_express_learn_about.htm&type=5&language=en_US).