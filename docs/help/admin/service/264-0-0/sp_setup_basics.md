---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e043278fc726170fc7c79333cf720060d4c821baf9d1ceebf282bcad51716928
title: Complete General Setup for Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_setup_basics.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_setup_basics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cd8a530be722440fdae860af283214b03bc06b341994734d04e3acc51db7188
description: Complete the general setup that's required for Service Assistant for Case, Messaging, and Voice.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Complete General Setup for Service Assistant

Complete the general setup that's required for Service Assistant for Case, Messaging, and Voice.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47645e41">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47645e41 ">To complete general setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47645e41 ">
              <p>Service Planner Builder permission set</p>
              <p>AND</p>
              <p>Agentforce Default Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application OR System Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

These steps walk you through the general setup of a Service Assistant agent the same way that you set up any other Agentforce agent. We assume that you know how to use the new Agentforce Builder and Agent Script, so we call out only the details that are specific to Service Assistant, especially subagents and knowledge grounding.

## Turn on General Features

Turn on Einstein Generative AI and Data 360 to use Service Assistant.

1. From Setup, in the Quick Find box, enter and select **Einstein Setup**.
2. From the Einstein Setup page, turn on Einstein.
    
    You can configure the other features listed in the Einstein Setup page, but they're not required. See [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).
3. [Set up Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US). Data 360 is required to use Service Assistant.

## Create a Service Assistant Agent

Use Agentforce Builder to create a Service Assistant agent from the Agentforce Service Assistant template.

The Agentforce Service Assistant template includes an agent user, standard and custom variables, system instructions, a router, and a default model. It doesn't include subagents, actions, or knowledge grounding, so you add your own. The router, system instructions, and custom variables support Service Assistant's issue resolution reasoning and logic, so don't modify them. Subagents are required. Actions and knowledge grounding are optional.

Before you create your agent, review these resources. The steps assume that you know how to navigate the new Agentforce Builder and that you're familiar with Agent Script. To make both easier, use Agentforce Optimizer. Describe the subagent or instructions that you want in plain language, and Optimizer proposes changes to your Agent Script for you to accept or decline.

- [Service Assistant Agent Template](https://help.salesforce.com/s/articleView?id=service.sp_template.htm&release=264.0.0&type=5 "The Service Assistant agent template comes with preconfigured components that Service Assistant uses to process case, messaging, and voice records."). It describes the router, system instructions, and standard and SRA\_ custom variables that the template preconfigures.
- [Ground Service Assistant with Subagents](https://help.salesforce.com/s/articleView?id=service.sp_topics_start.htm&type=5&language=en_US) and [Subagent Best Practices](https://help.salesforce.com/s/articleView?id=service.sp_topics_pb.htm&type=5&language=en_US). These are our guidelines for writing subagents and instructions. Service Assistant must have issue-specific subagents. It isn't designed to resolve an issue unless a related subagent exists for it. Create subagents for specific issue types, such as "Return Request" or "Billing Dispute." Don't create one catch-all subagent that tries to handle every request.
- [Explore Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_canvas.htm&type=5&language=en_US)
- [Agent Script](https://help.salesforce.com/s/articleView?id=ai.agent_script.htm&type=5&language=en_US)
- [Build, Extend, and Troubleshoot with Agent Optimizer in Agentforce Builder (Beta)](https://help.salesforce.com/s/articleView?id=ai.agent_optimize_dev.htm&type=5&language=en_US)

You can ground Service Assistant in your knowledge at two levels. An agent-level data library gives broad context from your entire library. Subagent-level libraries and knowledge actions specialize the grounding for an individual subagent. Service Assistant supports all Agentforce Data Library types.

1. From the App Launcher, find and select the **Agentforce Studio** app.
2. On the Agents tab, click **New Agent**.
3. Select the **Agentforce Service Assistant** template.
4. Under Agent Details, select an agent user.
    
    You must use a ServicePlanner User. Select **New User** to create one for Service Assistant, or select an existing ServicePlanner User.
    
    When you select **New User**, Agentforce creates an agent user for Service Assistant with this configuration. Don't remove the permission sets, which are assigned automatically.
    
    - Email: noreply@salesforce.com
    - Username: ServicePlanner User
    - Agent Type: Service Assistant
    - Profile: Einstein Agent
    - User license: Einstein Agent
    - Permission sets: Service Planner Agent User and Agentforce\_Service\_Assistant Permissions
    - Permission set license: Service Planner Access
5. Enter a name for your agent, and then click **Let's Go**.
6. **Optional**: In the Language Settings section, set the agent's Default Language and Allowed Languages. There's additional setup for translation that we recommend that you complete after you finish the general setup. See [Set Up Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation_setup.htm&release=264.0.0&type=5 "Add a language parameter to your agent's Agent Script so that Service Assistant translates dynamic plans into service reps' languages.").

## Add Subagents and Grounding

Create a subagent for each issue type that you want Service Assistant to resolve, and optionally ground your agent in your knowledge.

You can ground Service Assistant at the agent level and specialize the grounding for individual subagents. To specialize a subagent's grounding, add a custom knowledge action, a Data Library Express (Beta) of PDF files, or an Agentforce Data Library for content with images. When Service Assistant works on a record, it first searches the libraries and knowledge actions attached to the matching subagent, based on the information on the record. It then uses the agent's data library as broader context from your entire library.

For example, a refund subagent has a knowledge action that searches your refund policies, and an account subagent has a Data Library Express that contains a set of PDF files about your account processes. Service Assistant automatically retrieves knowledge from all your knowledge sources at each step, so you don't need to mention the actions or libraries in your instructions.

1. From the Explorer panel, hover over Subagents, click the plus icon, and then select **Create new subagent**.
2. Enter a name for the subagent, and then click **Create and Open**.
3. Edit the subagent's description and reasoning instructions, and then save your changes.
    
    Include your company's policies in your subagent and instructions for the particular cases that Service Assistant helps resolve. Make the scope the first paragraph of the instructions. Follow the guidelines in [Ground Service Assistant with Subagents](https://help.salesforce.com/s/articleView?id=service.sp_topics_start.htm&type=5&language=en_US) and [Subagent Best Practices](https://help.salesforce.com/s/articleView?id=service.sp_topics_pb.htm&type=5&language=en_US). If you need help, ask Agentforce Optimizer to draft or improve the instructions. See [Create a Custom Subagent](https://help.salesforce.com/s/articleView?id=ai.agent_topics_add_custom.htm&type=5&language=en_US).
4. Optional: To specialize the grounding for this subagent, add a data library or a custom knowledge action to the subagent.
    
    - To ground the subagent in a data library, use the subagent's Create Action setting to select a Data Library Express (Beta) or a general data library. Data Library Express is an easier way to ground a subagent in files. It supports up to 100 MB per library and English-language PDF, HTML, TXT, and MD files. For larger libraries or content with images, complex tables, or graphics, use an Agentforce Data Library, which supports up to 1,000 multilingual PDF, HTML, and TXT files. See [What Are Express Libraries? (Beta)](https://help.salesforce.com/s/articleView?id=ai.data_library_express_learn_about.htm&type=5&language=en_US).
    - To scope the subagent to specific knowledge articles, add a custom knowledge action. A knowledge action uses one retriever, which sets the filtering logic. Add several knowledge actions to a subagent to search different sources. See [Create a Custom Retriever Action](https://help.salesforce.com/s/articleView?id=ai.data_library_retriever_action.htm&type=5&language=en_US). Because a custom knowledge action uses a custom retriever, the agent user needs access to all the data model objects (DMOs) that were created for that retriever.
5. Repeat these steps for each subagent that you want to create.
6. **Optional**: To ground the agent in your knowledge, select a data library in the Data section.
    
    Attach one data library to give Service Assistant broad context from your entire library. The library can be only one type. See [Agentforce Data Library](https://help.salesforce.com/s/articleView?id=ai.data_library_concept.htm&type=5&language=en_US) and [Set Up Knowledge Grounding (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_ka_setup.htm&release=264.0.0&type=5 "Ground service plans in your knowledge base with Agentforce Data Libraries."). For all grounding options, see [Grounding with Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_knowled_topics.htm&type=5&language=en_US).

## Add Agent Actions

To automate tasks in a service plan, add Agentforce actions to your subagents.

Actions are optional, and you can add them at any time. Actions can take longer to set up, so we recommend skipping this task at first. Test and activate your agent, confirm that you can generate a general service plan and get it operating, and then add actions.

Agentforce actions in Service Assistant work the same way as in any other Agentforce agent, but they surface to reps differently. In dynamic plans, actions surface automatically in plan steps, whether the steps come from subagents or knowledge articles, when Service Assistant determines that an action can complete the current step. Reps run the action without leaving the component. In guidance plans, reps can invoke actions only on demand through agent chat. See [Agent Chat](https://help.salesforce.com/s/articleView?id=service.sp_agent_chat.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note By default, Service Assistant can run a matched action automatically. For any action that requires human confirmation before it runs, turn on Require User Confirmation on the action. See [Guidelines for Creating Actions](https://help.salesforce.com/s/articleView?id=service.sp_actions_guidelines.htm&type=5&language=en_US).

You can use standard actions or create custom actions that meet your business requirements. No standard actions are built specifically for Service Assistant. Custom Lightning types are also supported. See [Enhance Agent Action UI with Custom Lightning Types](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_enhance.htm&type=5&language=en_US).

1. Create your actions and add them to your subagents. See [Create a Custom Agent Action](https://help.salesforce.com/s/articleView?id=ai.agent_actions_custom.htm&type=5&language=en_US).
2. Give the ServicePlanner User access to what each action uses, such as the flow, prompt template, or Apex class.
    
    The ServicePlanner User runs the actions, so it needs this access for an action to surface and run. This table shows what to grant for each action type.
    
     
    | Action Type | Permissions |
    | --- | --- |
    | Prompt template actions | Prompt Template User permission set |
    | Flow actions | Run Flows app permission, or grant access to individual flows. See [Configure User Profile or Permission Set Access to a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_security.htm&type=5&language=en_US). |
    | Apex class actions | Apex class access: Select the Apex classes that the agent uses. See [Set Apex Class Access from Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_setting_apex_access.htm&type=5&language=en_US). |
3. Give the ServicePlanner User and your service reps access to the objects that the actions reference.
    
    The required level of access, such as Read or Edit, corresponds to the action's intended function. For example, Edit permissions are necessary for actions that update records or fields. Read permissions are for actions that verify data without modifying it.
4. For any action that requires user input or confirmation from the service rep, assign your service reps the Unmetered User Based AI permission set license and Unmetered User Based AI permission set.

## Test in Preview and Activate Your Agent

Test how your subagents respond in Preview, and then commit and activate your agent.

1. Click **Preview**, select Simulate mode, and test how your subagents respond to realistic customer issues.
    
    Preview runs your agent as a standalone agent, without Service Assistant's built-in reasoning and logic for resolving records. It doesn't generate a full service plan, so use Preview to test how each subagent follows your instructions and Agent Script. Agentforce Testing Center isn't supported for Service Assistant.
    
    We recommend that you write a test scenario for each subagent. A scenario is a realistic issue that a customer brings to a subagent. Enter the messages that the customer would send, and check these results.
    
    - Which subagent the router selects
    - Whether your conditions trigger and your actions run at the right points
    - Whether your Agent Script is valid
    - What your knowledge returns
    
    If your subagents use context variables, enter sample values on the Context Variables tab, and leave the SRA\_ variables as they are.
    
    To see a full service plan, test on a live record after you activate your agent and complete the setup steps required for each object. For full testing guidance, see [Test Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_comps_build.htm&type=5&language=en_US).
2. From the top right of Agentforce Builder, click **Commit Version**.
    
    You must commit a version before you can activate it. You can't edit a committed version. To make more changes, click **New Version**.
3. Click **Activate**.

After you activate your agent, set up Service Assistant for each object that you want to use it with.

- [Set Up Service Assistant for Case](https://help.salesforce.com/s/articleView?id=service.sp_setup_case.htm&release=264.0.0&type=5 "Complete the required setup steps for Service Assistant for Case.")
- [Set Up Service Assistant for Messaging](https://help.salesforce.com/s/articleView?id=service.sp_setup_msg.htm&release=264.0.0&type=5 "Complete the required setup steps for Service Assistant for Messaging.")
- [Set Up Service Assistant for Voice](https://help.salesforce.com/s/articleView?id=service.sp_setup_vc.htm&release=264.0.0&type=5 "Complete the required setup steps for Service Assistant for Voice.")