---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0766a49862ac3eb0cc14497ff88b431bb883bc82cc100bac06c21ec35fd67a4c
title: Set Up Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_start_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_start_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f688759ad24c68ab15cafdf4939986a0cc4538fb5b558fb1df5fe15796c97b7
description: Plan your use cases, review agent setup considerations, and follow the setup steps for Service Assistant for Case, Messaging, and Voice.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Set Up Service Assistant

Plan your use cases, review agent setup considerations, and follow the setup steps for Service Assistant for Case, Messaging, and Voice.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_important.png)

Important Starting December 2, 2026, you create and manage Service Assistant agents in the new Agentforce Builder, and you can no longer create new Service Assistant agents in the legacy builder. You can still create new versions of your existing legacy agents. To move your existing agents to the new builder, see [Migrate Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_migration.htm&release=264.0.0&type=5 "Understand how Service Assistant agents move from the legacy builder to the new Agentforce Builder, what the migration tool does, and how to test and activate migrated agents.").

The procedures in this section guide you through the core service plan configuration for Service Assistant for Case, Messaging, and Voice. You create your agent, add subagents, optionally add actions, turn on Service Assistant for each object, and confirm that you can generate service plans.

- [Complete General Setup](https://help.salesforce.com/s/articleView?id=service.sp_setup_basics.htm&language=en_US) guides you through turning on Einstein and Data 360, and creating and activating your agent.
- [Set Up Service Assistant for Case](https://help.salesforce.com/s/articleView?id=service.sp_setup_case.htm&language=en_US) guides you through case-specific setup. Case supports guidance plans and dynamic plans, but you can turn on only one plan type at a time. You also set your eligibility criteria, choose the case fields and objects to ground on, assign permissions, and add the component to the case record page.
- [Set Up Service Assistant for Messaging](https://help.salesforce.com/s/articleView?id=service.sp_setup_msg.htm&language=en_US) guides you through messaging-specific setup. Messaging supports dynamic plans only. You set your eligibility criteria, assign permissions, turn on Service Assistant for Messaging Session, and add the component to the record page. Service Assistant grounds on the entire transcript automatically.
- [Set Up Service Assistant for Voice](https://help.salesforce.com/s/articleView?id=service.sp_setup_vc.htm&language=en_US) guides you through voice-specific setup. Voice supports dynamic plans only. Before you begin, confirm that you set up Agentforce Contact Center Voice or Partner Contact Center Voice with call transcription. You set your eligibility criteria, assign permissions, turn on Service Assistant for Voice, and add the component to the record page.
- [Set Up Knowledge Grounding](https://help.salesforce.com/s/articleView?id=service.sp_ka_setup.htm&type=5&language=en_US) guides you through setting up a sample data library, confirming that users have the correct permissions, and testing your grounding.
- [Configure Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_extend_ov.htm&release=264.0.0&type=5 "After you set up and turn on Service Assistant, extend your agent with optional features that ground service plans in more of your data, customize how Service Assistant works, and give service reps additional resolution tools.") covers the optional features that you can add after you confirm that you can generate service plans.

## Planning Your Use Cases

Before you begin setup, identify two or three issue types to configure and test first. Well-defined use cases give every setup decision a clear purpose. For example, you build a subagent for a specific issue type, such as Transaction Declined, not a generic placeholder. This keeps your configuration focused and makes it easier to confirm that your setup works as expected. Avoid subagents that describe what Service Assistant already does. A subagent named Case Resolution Assistance or Resolve the Issue prevents Service Assistant from accurately categorizing records.

Select your setup and test scenarios around these criteria.

- **Common issues**. Choose issue types that your team handles frequently and that have well-documented procedures and knowledge articles with clear, step-by-step resolution processes. These processes are easier to turn into subagents and instructions, and they improve knowledge grounding performance. For best practices on creating instructions and optimizing your knowledge articles for Service Assistant, see [Grounding with Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_knowled_topics.htm&type=5&language=en_US).
- **Straightforward resolution**. Avoid complex issues for your initial setup and testing. Start with issue types that have a clear resolution path and resolution steps that you can automate with agent actions. Scale to more complex issues after Service Assistant is set up and operating.

After you identify your use cases, plan your subagent structure. Each issue type that you want Service Assistant to resolve maps to a subagent, and the subagent's description is the reasoning anchor for the plan. The description tells Service Assistant which issue it's resolving and which knowledge articles to search.

You don't need a unique subagent for every issue variation. Instead, group related variations into a single, well-structured subagent. For example, one Transaction Declined subagent can cover several variations. Service Assistant uses the subagent description, including any listed variations, to match the record details to the subagent. The more detail the description provides, the more reliably Service Assistant matches a record to the right subagent. For more guidance, see [Subagent Best Practices](https://help.salesforce.com/s/articleView?id=service.sp_topics_pb.htm&type=5&language=en_US).

 
| Subagent Part | Example |
| --- | --- |
| Label | Transaction Declined |
| Description | Guide service reps in helping customers resolve declined credit card transactions. Questions are related to authorization failures, including declining reason codes such as insufficient funds, suspected fraud, incorrect card details, travel blocks, and daily spending limits. |

If you plan to automate tasks with agent actions, identify which steps in your resolution workflow are good candidates for automation before you begin. Take stock of your existing flows, Apex classes, and prompt templates that can serve as the basis for custom actions.

You set up and configure actions with the standard Agentforce action process. We provide general guidelines and details on how to effectively surface actions in service plans in [Grounding with Agent Actions](https://help.salesforce.com/s/articleView?id=service.sp_actions.htm&type=5&language=en_US).

## Agent Setup Considerations

Before you create the agent, keep these points in mind.

- You build Service Assistant agents in the [new Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_tour.htm&type=5&language=en_US).
- Service Assistant has its own agent template: Agentforce Service Assistant. The template includes an agent user, standard and custom variables, system instructions, a router, and a default model. It doesn't include subagents, actions, or knowledge grounding, so you add your own. The router and system instructions are built in, and the template's SRA\_ variables support Service Assistant behavior. Don't modify them. See [Service Assistant Agent Template](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&release=264.0.0&type=5 "The Service Assistant agent template comes with preconfigured components that Service Assistant uses to process case, messaging, and voice records.").
- When you create the agent, an agent user named ServicePlanner User is automatically assigned two permission sets: Service Planner Agent User and Agentforce\_Service\_Assistant Permissions. If you give your agent a name other than Service Assistant, the permission set name matches your agent name. You must use a ServicePlanner User as the agent user.

As you add subagents and instructions, note these points.

- The steps walk you through all mandatory agent setup to create your Service Assistant agent and add subagents and instructions. Subagents and instructions play a critical role in Service Assistant and require a particular structure. Make sure that you've reviewed [Ground Service Assistant with Subagents](https://help.salesforce.com/s/articleView?id=service.sp_topics_start.htm&type=5&language=en_US).
- Dynamic plans use Agent Script, so you can add conditions, variables, and action references to your subagent instructions. Guidance plans, which are available only for case, use static instructions and don't support Agent Script logic. In guidance plans, reps can use the actions that you add to a subagent on demand in agent chat, but plan steps never reference them. Quick actions appear as buttons in plan steps. See [Agent Script](https://help.salesforce.com/s/articleView?id=ai.agent_script.htm&type=5&language=en_US).

Translation and knowledge grounding have their own setup.

- Service Assistant supports translation. Dynamic plans appear in the language of the user who starts the plan, and you add the language parameter to your Agent Script and complete the Service Assistant language configuration. Guidance plans use separate translation settings. This setup covers only the agent's language settings. For the rest of the translation setup, see [Set Up Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation_setup.htm&release=264.0.0&type=5 "Add a language parameter to your agent's Agent Script so that Service Assistant translates dynamic plans into service reps' languages.") for dynamic plans and [Set Up Guidance Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_translation_setup.htm&release=264.0.0&type=5 "Turn on Real-Time Translations to translate guidance service plans into service reps' preferred language.") for guidance plans.
- Service Assistant supports all Agentforce Data Library types. The general setup covers the agent-level and subagent-level grounding options. Because knowledge grounding depends on the right permissions and needs its own testing, separate setup steps cover the Knowledge data type, which is the standard type: [Set Up Knowledge Grounding](https://help.salesforce.com/s/articleView?id=service.sp_ka_setup.htm&type=5&language=en_US). Those steps walk you through assigning the right permissions to the right users and testing your grounding. Setup for other data types follows the general Agentforce guidance. You can ground Service Assistant at the agent level and specialize the grounding for individual subagents. When Service Assistant works on a record, it first searches the libraries and knowledge actions attached to the matching subagent, based on the information on the record. It then uses the agent's data library as broader context from your entire library. Service Assistant retrieves knowledge automatically at each step, so you don't need to mention the libraries or actions in your instructions.
    - For the agent, attach one data library in the Data section of the builder. It can be only one type. See [Agentforce Data Library](https://help.salesforce.com/s/articleView?id=ai.data_library_concept.htm&type=5&language=en_US).
    - For an individual subagent, add as many libraries as you need. Ground the subagent in a Data Library Express (Beta) or a general data library. Data Library Express supports up to 100 MB per library and English-language PDF, HTML, TXT, and MD files. For larger libraries or content with images, complex tables, or graphics, use an Agentforce Data Library, which supports up to 1,000 multilingual PDF, HTML, and TXT files. See [What Are Express Libraries? (Beta)](https://help.salesforce.com/s/articleView?id=ai.data_library_express_learn_about.htm&type=5&language=en_US).
    - For an individual subagent, add a custom knowledge action to scope it to specific knowledge articles. A knowledge action uses one retriever, which sets the filtering logic. See [Create a Custom Retriever Action](https://help.salesforce.com/s/articleView?id=ai.data_library_retriever_action.htm&type=5&language=en_US).

## Testing Service Assistant

Service Assistant isn't supported in the Agentforce Testing Center because service plans are provided through a Lightning web component. Instead, test in two phases.

First, use Preview in Simulate mode in Agentforce Builder. Write test scenarios for each subagent, enter utterances as the customer, and check routing, conditions, actions, Agent Script validity, and knowledge. Preview runs your agent without Service Assistant's built-in reasoning and logic, and it doesn't create a service plan. If your subagents use context variables, enter sample values on the Context Variables tab, and leave the SRA\_ variables as they are. To improve your subagent instructions, use Agentforce Optimizer, which bases its suggestions on your script and not on Service Assistant's reasoning.

To test the full behavior, generate a service plan on a record that meets your eligibility criteria, and evaluate the plan step by step. Confirm that the guidance reflects your grounding sources and that Service Assistant surfaces the right actions at the right time. As you test, refine your subagent descriptions, knowledge articles, and action descriptions until the plans match what you expect. Test in a sandbox when possible before you activate the agent in production. For more guidance, see [Test Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_comps_build.htm&release=264.0.0&type=5 "To test the accuracy of your Service Assistant setup, create service plans on the record page. How you test depends on the plan type you use.").

- **[Service Assistant Agent Template](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&release=264.0.0&type=5)**  
    The Service Assistant agent template comes with preconfigured components that Service Assistant uses to process case, messaging, and voice records.
- **[Complete General Setup for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_setup_basics.htm&release=264.0.0&type=5)**  
    Complete the general setup that's required for Service Assistant for Case, Messaging, and Voice.
- **[Set Up Service Assistant for Case](https://help.salesforce.com/s/articleView?id=service.sp_setup_case.htm&release=264.0.0&type=5)**  
    Complete the required setup steps for Service Assistant for Case.
- **[Set Up Service Assistant for Messaging](https://help.salesforce.com/s/articleView?id=service.sp_setup_msg.htm&release=264.0.0&type=5)**  
    Complete the required setup steps for Service Assistant for Messaging.
- **[Set Up Service Assistant for Voice](https://help.salesforce.com/s/articleView?id=service.sp_setup_vc.htm&release=264.0.0&type=5)**  
    Complete the required setup steps for Service Assistant for Voice.
- **[Set Up Context Variables for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_setup_cv.htm&release=264.0.0&type=5)**  
    Give Service Assistant the ID of the active record so that it can complete actions such as closing a case or updating a record without the service rep entering the ID manually.