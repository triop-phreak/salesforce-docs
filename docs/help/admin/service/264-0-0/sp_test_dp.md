---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dec9e678a86454efacbfa11513ab4978a47eb9a39d709d95ba2ab2c5e9011aa0
title: Test Dynamic Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_test_dp.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_test_dp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f86d66a43b8efeef7b8540b019f9c3a0308ae3c4d7cccba857b9c11c59ad104
description: To test the accuracy of your Service Assistant setup for dynamic plans, start them on case or messaging records and review the service plan summary, plan steps, and knowledge configuration.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Test Dynamic Plans

To test the accuracy of your Service Assistant setup for dynamic plans, start them on case or messaging records and review the service plan summary, plan steps, and knowledge configuration.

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
              <a name="sp_test_dp__image_scz_pgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_test_dp__image_scz_pgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case, Messaging, and Voice</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27046e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27046e74 ">To test Service Assistant: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27046e74 ">
              <p>Service Planner Builder permission set</p>
              <p>AND</p>
              <p>Agentforce Default Admin permission set</p>
              <p>AND</p>
              <p>Data Cloud Architect permission set*</p>
              <p style="margin-bottom:0;">*Required if you use knowledge grounding. Make sure the permission set has access to your
                default data space. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_associate_perm_sets.htm&amp;language=en_US&amp;type=5" target="_blank">Default Data Space Access</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

- [How to Test Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_test_dp.htm&release=264.0.0&type=5)
- [Generate and Evaluate the Service Plan Summary and Initiation](https://help.salesforce.com/s/articleView?id=service.sp_test_dp.htm&release=264.0.0&type=5)
- [Case Summary Plan](https://help.salesforce.com/s/articleView?id=service.sp_test_dp.htm&release=264.0.0&type=5)
- [Messaging Summary Plan](https://help.salesforce.com/s/articleView?id=service.sp_test_dp.htm&release=264.0.0&type=5)
- [Voice Plan Initiation](https://help.salesforce.com/s/articleView?id=service.sp_test_dp.htm&release=264.0.0&type=5)
- [Troubleshoot Plan Initiation Error Messages](https://help.salesforce.com/s/articleView?id=service.sp_test_dp.htm&release=264.0.0&type=5)
- [Work and Review a Dynamic Plan](https://help.salesforce.com/s/articleView?id=service.sp_test_dp.htm&release=264.0.0&type=5)
- [Troubleshoot Knowledge Grounding](https://help.salesforce.com/s/articleView?id=service.sp_test_dp.htm&release=264.0.0&type=5)

## How to Test Dynamic Plans

A dynamic plan is a real-time plan that adapts as the record changes, available for both cases and messaging sessions. To test dynamic plans, generate them on records. Service Assistant provides service plans through a Lightning web component, so they can't be tested in the Agentforce Builder or Agentforce Testing Center. For general testing setup, how to pick use cases to test, and knowledge grounding guidance that applies to all plan types, see [Test Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_comps_build.htm&release=264.0.0&type=5 "To test the accuracy of your Service Assistant setup, create service plans on the record page. How you test depends on the plan type you use.").

A dynamic plan has no set length or end time. Its length depends on how much the case or messaging session evolves and how much information your grounding sources hold to address the issue. Service Assistant adds steps as the record changes and the resolution progresses, so a plan grounded in richer sources and a longer conversation runs more steps than one with limited context. The plan ends automatically when the messaging session ends. Closing a case doesn’t end the plan. The plan history is saved in the component feed and is accessible after the record is closed or ended.

![Service plan example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_plans_ov.png)

## Generate and Evaluate the Service Plan Summary and Initiation

When a record meets your eligibility criteria, Service Assistant drafts a service plan summary that includes a summary of the record and a general overview of the resolution steps, known as summary steps. After the summary generates, the **Start Plan** button appears. You click **Start Plan** to begin the real-time, interactive workflow.

When the summary generates depends on the record type.

- **Case**: A summary plan generates once the record is opened and meets your eligibility criteria. Keep in mind there is no indication that a plan is generating. It shows automatically a few moments after the record page is opened.
- **Messaging**: A summary plan generates once there is enough context in the chat that provides a clear issue or customer intent. Processing time can vary and there is no indication that a summary plan is generating. It shows automatically a few moments after a clear issue is identified in the chat. If you turn on Start Plans Automatically from the Service Assistant Setup page, the plan starts automatically and the first step is shown after an issue is identified. There is also no indication that the first step is generating. The component remains static and you only see the summary plan.
- **Voice**: There are no summary plans for voice calls. The plan starts automatically and the first step is shown once the eligibility criteria is met. However, the transcript requires enough context that provides a clear issue or customer intent. It can take time before you see the first step in the plan show in the component, and there is no indication that a step is generating. The step shows automatically a few moments after a clear issue is identified in the transcript.

As part of the summary, Service Assistant identifies the issue and assigns the matched subagent. Confirm that the correct subagent is assigned. For cases, Service Assistant assigns the subagent based on the Subject and Description fields set in your Service AI Grounding configuration. For messaging sessions, it assigns the subagent based on the context of the conversation transcript.

A summary plan can take up to one minute to show. For cases, the component shows “Service Assistant is working on it…” while the summary generates. For messaging sessions, it shows “Service Assistant is listening…” until Service Assistant identifies the issue, and then “Service Assistant is working on it…”. Every case summary begins with **Service Plan Available:** followed by the subagent name.

## Case Summary Plan

To start the testing process, open an existing case or create a new one. Make sure that the case meets your eligibility criteria. When a case is opened or created, Service Assistant drafts the summary. Here is an example.

The level of detail of both the case summary and summary steps varies and is based on the amount of information in the case, what fields and objects you have set in your Service AI Grounding configuration, and the amount of information in subagents, instructions, and knowledge articles. Generally, when you have a more detailed service plan summary (as shown above), you can expect the drafted service plan to be fairly detailed.

Specifically, the Subject and Description fields are critical because Service Assistant uses them to categorize the case and match it to a subagent. Although Service Assistant grounds on additional fields and objects set in your Service AI Grounding configuration, the Subject and Description need clear, specific information to generate an accurate plan. Generally, the more detailed the fields are, the better the match.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27046e264">Example Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27046e267">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Example Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27046e264 ">The customer is traveling to Kenya and needs help understanding what travel documents
              are required besides a passport. She's unsure whether she needs a visa, where to apply for
              one, and the vaccination requirements.</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d27046e267 ">
              <p dir="ltr">This description works because there's enough detail for Service Assistant to
                match relevant subagents and knowledge articles to the case. </p>
              <ul>
                <li>It contains specific information (Kenya)</li>

                <li>It has clear context (travel document requirements)</li>

                <li>It states specific concerns (visa, vaccinations, accommodations, financial
                  requirements)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Example Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27046e264 ">Customer needs help with travel documents.</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d27046e267 ">
              <p>Although this description would work to draft a plan summary, the summary would be
                generic. </p>
              <p style="margin-bottom:0;">There isn't sufficient context for Service Assistant to generate a focused plan. Although
                the keywords "travel documents" are used, it doesn't specify the country where you have a
                specific subagent or knowledge article. If the specific information is found in your other
                Service AI Grounding fields or objects, then Service Assistant can reference the more
                specific subagent and knowledge article. </p>
            </td>

          </tr>
        </tbody>
      </table>

## Messaging Summary Plan

To start the testing process, open a messaging session that meets your eligibility criteria. A messaging session doesn't generate a summary as soon as it's opened. Service Assistant generates the service plan summary only after the conversation contains enough context to identify the customers issue.

- If the early messages don't contain information that matches a subagent, Service Assistant keeps monitoring the conversation and generates the summary when a later message provides a match. The amount of conversation needed to generate the summary can vary.
- To test this behavior, send messages that reflect the use cases in your subagents and confirm that Service Assistant generates a summary and identifies the matched subagent.

![Service plan example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_setup_msg_summary\(2\).png)

If the summary doesn't show for a messaging session, confirm these requirements are met.

- The user testing the plan has access to the eligibility flow, even if they have the Run Flows permission. The Run Flows permission alone doesn't grant access to the eligibility flow. See [Service Plan Eligibility Criteria](https://help.salesforce.com/s/articleView?id=service.sp_eligibility_reference.htm&type=5&language=en_US) and [Set Up Service Assistant for Messaging](https://help.salesforce.com/s/articleView?id=service.sp_setup_msg.htm&type=5&language=en_US).
- The conversation contains enough context to identify the issue. A summary isn't generated before the conversation gives Service Assistant enough context.
- The messaging session record is owned by a human agent, not a queue or bot user. Service Assistant doesn't generate a plan for a record owned by a bot user or queue.

## Voice Plan Initiation

When you have an active voice call, your eligibility criteria are met, and there's enough context based on the transcript, the service plan starts automatically and the first step of the plan appears. There's no Start Plan button.

![Service plan example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_setup_vc_summary.png)

What counts as enough context to start the plan depends on whether there's an issue or problem clearly defined in the transcript. There's no standard threshold for the number of messages required to have the first step of the plan show in the component. Plan processing and initiation depend on the telephony model, transcript processing time, and clarity of the messages in the transcript.

Also, there is no indication that a step is generating. The component remains static. The step shows automatically a few moments after a clear issue is identified in the transcript.

If you don't see the first step after a clear issue is identified in the call transcript:

- Check the permissions for your agent user (ServicePlanner User). Make sure it has the app permissions required for the Agent Voice Access permission set.
- Confirm you have a default agent assigned in the Setup page and confirm the agent is active. Also check that the agent has a subagent that matches the specific issue referenced in the transcript.
- Check your eligibility flow configuration and access to the flow. Make sure the voice call type is eligible for a plan and that you have direct access to the flow, even if you have the Run All Flows app permission. The flow doesn't run on the ServicePlanner User's permissions.

## Troubleshoot Plan Initiation Error Messages

If the plan summary generation doesn't start or you see the listed error messages, take these troubleshooting steps. These error messages also apply to Voice even though there's no summary plan provided. The messages indicate a plan initiation error and show directly in the component.

Error Messages

- We couldn't draft a service plan summary. We'll keep trying, but if the issue continues, contact your Salesforce admin.
- There's not enough information to draft a service plan summary. Add more details, then check back here.
- We couldn't draft a service plan because no relevant subagents exist. Ask your Salesforce admin to create one, or add more context to the item.

General Troubleshooting Steps (All Objects)

- Make sure you have the right permissions. Admins require the Service Planner Builder and Agentforce Default Admin permission sets. If you use knowledge grounding, make sure you have the Data Cloud Architect permission set with access to the default data space. Service reps require the Service Planner User permission set and Access Agentforce Default Agent permission set.
- Make sure the ServicePlanner User has these permission sets assigned: Service Planner Agent User, Agentforce\_Service\_Assistant Permissions, and Data 360 User.
- Make sure your knowledge articles contain accurate, comprehensive, and well-structured information. Service Assistant includes knowledge information in the summary steps.
- If you see the error message "We couldn't draft a service plan because no relevant subagents exist. Ask your Salesforce admin to create one, or add more context to the item," this means that Service Assistant can't find a subagent that matches the record details. The previous troubleshooting steps apply. In addition, review your subagents and instructions. Make sure they follow the guidelines in [Grounding Service Assistant with Topics](https://help.salesforce.com/s/articleView?id=service.sp_topics_start.htm&type=5&language=en_US) and [Topic Best Practices](https://help.salesforce.com/s/articleView?id=service.sp_topics_pb.htm&language=en_US&type=5).
    - Make sure that relevant subagents and instructions are created for the record.
    - Make sure each subagent has a distinct title like "Return Request" or "Refund Request."
    - Don't create generic, catch-all subagents like "Case resolution assistance." Subagents describe your company's specific policies and standards for resolving a particular case type. A subagent titled "Case resolution assistance" is too broad and prevents Service Assistant from matching cases to the right subagent. Instead, create distinct subagents that each address one specific case category, such as "Product Defect Report," "Billing Dispute," or "Account Access Issue."
    - Break down case types into subagent categories. For example, use a broad subagent like "Return Request" for general information on how to process returns. This is best for when the case doesn't mention an explicit item. For return processes that vary in scope and processes, create individual return request subagents like "Shoe Return Request." These are simple examples, but the idea is to make sure that you have enough information in your subagents and instructions that try to address the varying levels of information a specific case can have.
    - Don't include several pieces of information in one instruction. Each instruction needs to outline a singular task or process that's required for resolving the issue.

Case Troubleshooting Steps

- Make sure the case has a clear, descriptive subject that relates to your subagent.
- Make sure the case has sufficient detail in the description about the issue or request. We recommend 1–2 sentences.
- Review your Service AI Grounding configuration. Make sure that all the fields and related case objects you want to ground on are selected. Then review the data of these fields in the case. Make sure there is clear and non-conflicting information in your grounding fields or case feed, comments, and emails. Conflicting information can result in less detailed or unclear case summaries and summary steps.

Messaging and Voice Troubleshooting Steps

- Service Assistant grounds in the conversation transcript. Make sure the conversation includes clear, specific details about the customer's issue so Service Assistant can match a subagent and generate focused summary steps.
- Confirm that the summary requirements are met: the conversation contains enough context to identify the issue, at least one message matches a subagent, the record is owned by a human agent and not a bot user, and the user testing the plan has access to the eligibility flow.

## Work and Review a Dynamic Plan

After you have a successful plan summary, click **Start Plan** to begin the workflow. For voice, you don't click Start Plan. The plan starts automatically.

Unlike a guidance plan, a dynamic plan doesn't draft a full checklist at once. Service Assistant presents one step at a time, adapts each step as the record changes, and can surface agent actions to automate a step. As you work the plan, evaluate it for accuracy and relevance.

**Review the Guidance at Each Step**

- Review the guidance at each step to confirm it's accurate, relevant, and consistent with the resolution guidance in your subagents, instructions, and knowledge articles.
- Review the wording of each step, and confirm that any agent actions surface and execute as expected. When an action is available to complete a step, Service Assistant surfaces it in the step for you to confirm and run, or the action runs automatically based on your configuration.

**Subagent-Based Steps**

- Steps created from subagent instructions are formed directly from the guidance you provide in each instruction. From a sample service plan, a subagent-based step is "Conduct identity verification to ensure the user's eligibility for document processing."
- If a step relies only on a subagent (without knowledge grounding), it doesn't include any citation links.
- The subagent that matched to your case is used to generate the plan. The subagent name is listed at the top of the service plan.

**Knowledge-Based Steps**

Service plans are grounded in your knowledge articles when you set up a data library using the knowledge data type and have Show Sources enabled. See [Set Up Knowledge Grounding](https://help.salesforce.com/s/articleView?id=service.sp_ka_setup.htm&type=5&language=en_US).

Display and Navigation

- Each step created from a knowledge article is cited with a number at the end of the step in the form of \[1\]. The citation contains a hyperlink to the corresponding entry in the Sources section that lists the name of the knowledge article. To show citations, enable Show Sources in your data library setup.
- Because a dynamic plan creates each step in real time, each step has its own Sources section rather than a single Sources section for the whole plan. Confirm that each step's citations link to the article used for that step.
- The same article can appear under a different citation number from one step to the next. In a dynamic plan, citation numbers aren't consistent across steps because each step is created and cited on its own. This behavior is expected and differs from a guidance plan, where an article used in multiple steps keeps the same citation number.
- A step can be created from both a subagent and a knowledge article.
- A step can be created from multiple knowledge articles. This is indicated when you see two or more citations at the end of a step, like \[1\]\[2\].

![Placeholder: Example of a dynamic plan step with a per-step Sources section and knowledge citations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_dp_citations.png)

**Non-Grounded Steps**

Service Assistant can propose its own steps that aren't based on your grounding sources. Proposed steps show when there isn't enough information in your subagents, instructions, or knowledge articles. In a dynamic plan, Service Assistant flags a proposed step with language such as "There's no information in your company documents. Here's what I suggest, but it might not be correct." Use these flags during testing to find gaps in your grounding sources, and then add the missing guidance to your subagents, instructions, or knowledge articles.

**Dynamic Plan Updates**

A dynamic plan updates its steps in real time as new information arrives. Unlike a guidance plan, you can't redraft a dynamic plan. Instead, you update your grounding sources during the plan, and Service Assistant picks up the updates as they're made. How you test this behavior depends on the record type.

For cases, update the fields and objects set in your Service AI Grounding configuration and confirm that Service Assistant incorporates the changes.

- Service Assistant monitors the case through the fields and objects set in your Service AI Grounding configuration.
- New case emails always update the current step in real time. If you turn on Update Plan Context When Case Fields Change, Update Plan Context When Case Comments Change, or both, case field updates and case comment updates (internal or external) also update the current step in real time.
- Case Feed updates are tracked but don't update the current step. They're incorporated into the next step instead.

For messaging sessions, Service Assistant grounds the plan in the conversation transcript, so updates are highly real-time. Send new messages in the session and confirm that Service Assistant updates the plan as the chat feed advances.

- Service Assistant monitors the entire transcript and generates a new plan step as each new message comes in, so each step reflects where the conversation currently stands.
- Unlike a case, where only a new case email updates the current step, a messaging session updates step by step as the conversation progresses.

**Test Agent Actions**

In a dynamic plan, Service Assistant surfaces an agent action automatically when it matches the action to a plan step. As you work the plan, pay attention to which actions are presented and where they're missed. If an action you expect doesn't surface in a step, try these methods.

- Add a direct reference to the action in a subagent instruction. Reference the action by its label, not its API name, and tell Service Assistant when to use it. For example, "As a first step, use the Get Travel Records action." A direct reference forces Service Assistant to include the action, so use it for mandatory steps that must always run. See [Actions in Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_actions_matching.htm&release=264.0.0&type=5 "Service Assistant automatically adds actions to plan steps by comparing your action descriptions and input and output instructions against the record details and grounding sources.").
- Refine the action description. For situational steps that run only when conditions are met, Service Assistant relies on context matching, so write descriptions that mirror the terminology in your subagent instructions and knowledge articles. See [Guidelines for Creating Actions](https://help.salesforce.com/s/articleView?id=service.sp_actions_guidelines.htm&release=264.0.0&type=5 "Follow these guidelines to write effective action descriptions and to set up Service Assistant action inputs and outputs.").
- Check the action's permissions for the ServicePlanner User. Actions run under the ServicePlanner User's permissions, and a missing permission can cause an action to fail or return blank data. See [Action Permissions](https://help.salesforce.com/s/articleView?id=service.sp_actions_permissions.htm&release=264.0.0&type=5 "Actions run under the ServicePlanner User's permissions. Grant the access that your actions require so that they can run.").

After an action runs, Service Assistant sometimes prompts with open-ended language, such as "The record is updated. Let me know how to proceed," instead of advancing to the next step. To keep the plan moving, state what happens next in your subagent instructions, such as "After the action completes, immediately proceed to verify entry requirements." For more details on configuring and matching actions, see [Grounding Service Assistant with Agent Actions (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_actions.htm&release=264.0.0&type=5 "Learn how Service Assistant uses agent actions to automate plan steps and review our recommended configuration guidelines.").

**Require Specific Information in a Plan**

To make sure specific information always appears in a plan, put it in a subagent instruction. Use this technique when the information isn't pulled from your knowledge articles. Write the instruction to state exactly what you want and when, such as "As a first step, verify the customer's account status." Information stated this way in an instruction is always included in the plan.

**Advance the Plan**

Dynamic plans advance steps automatically when a step is completed with an agent action. For a step that isn't automated by an action, Service Assistant states what the service rep does manually to complete the step, and then it waits for the rep to confirm. This behavior is expected, and Service Assistant especially waits when you ask an informational question in the agent chat.

- For a step that isn't automated, Service Assistant describes the task to complete and prompts the rep with language such as "Let me know once this step is complete." The plan doesn't advance on its own.
- To move the plan forward, respond with language that clearly reflects that the step is complete, such as "Completed," "Step complete," or "Go to the next step." Service Assistant then generates the next step.

Generally, work through the resolution guidance and evaluate the wording of each step for accuracy and consistency with your service specialists and your knowledge and subagent instructions.

**Subagent Switching**

Service Assistant detects the customer's intent as the case progresses and can switch to the relevant subagent to provide guidance from that subagent and its related knowledge information. Test this behavior by introducing a second issue and confirming that Service Assistant switches subagents.

- If the resolution starts with one subagent's issue but shifts to a second issue, Service Assistant switches to the second subagent, gathers the information it needs, and resolves that part of the plan.
- When the second issue is resolved, Service Assistant can automatically switch back to the original subagent. In some instances, it doesn't switch back on its own. Use the chat to redirect it, such as "Let's go back to the original issue."

For more details, see [Service Plan Record Processing](https://help.salesforce.com/s/articleView?id=service.sp_plan_processing.htm&type=5&language=en_US).

**Using the Agent Chat**

Test the agent chat to confirm that Service Assistant can look up knowledge and run actions on demand. To use the agent chat, add the General CRM and FAQ subagents to your agent. See [Agent Chat for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&type=5&language=en_US).

- Ask a knowledge question, or ask for knowledge information, and confirm that Service Assistant returns relevant information from your knowledge articles.
- Ask Service Assistant to launch a common action, such as drafting an email, and any custom actions you've added. If an action doesn't work, check the action's permissions for the ServicePlanner User. See [Action Permissions](https://help.salesforce.com/s/articleView?id=service.sp_actions_permissions.htm&release=264.0.0&type=5 "Actions run under the ServicePlanner User's permissions. Grant the access that your actions require so that they can run.").

![Placeholder: Example of a dynamic plan step with a per-step Sources section and knowledge citations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_chat.png)

What happens to the agent chat when the record is done depends on the channel. Closing a case doesn’t end the service plan. Service Assistant and the agent chat stay available until the case is deleted, and if a grounded case field or record is updated, Service Assistant can propose new steps. When a messaging session ends, the service plan ends, but Service Assistant and the chat box stay available for about 24 hours. In both cases, you can complete wrap-up tasks such as asking for a summary, drafting a follow-up email, asking knowledge questions, running actions, or getting general help using the chat. In all cases, the feed history persists and stays visible, so you can review the full record of the plan steps, actions, and chat interactions after the record is done.

## Troubleshoot Knowledge Grounding

If knowledge articles aren't cited, the cited articles aren't relevant, or you see the general error messages, try these troubleshooting steps. Knowledge grounding works the same across plan types, so this guidance applies to both cases and messaging sessions. In a dynamic plan, remember that each step is created and cited on its own, so a citation problem can appear on one step but not another.

General Error Messages

- Something went wrong while creating a plan. Ask your Salesforce admin to review the data library configuration.
- I couldn't find any sources to cite. Ask your Salesforce admin to check the data library configuration.
- We couldn't show any sources. Ask your Salesforce admin for help.

Check User Permissions and Data Access

- Confirm your agent is active.
- Confirm all users have the correct knowledge grounding permissions. See [Best Practices for Grounding Service Assistant in Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_knowledge_practices.htm&type=5&language=en_US). Pay close attention to the ServicePlanner User's permissions. Check that it has the Data 360 User permission set and that the user has access to any custom record types and to the data categories assigned to your knowledge articles.
- Confirm that you (the admin), service reps, and the ServicePlanner User have access to the default data space on their permission sets. Generally, only the Service Assistant admin needs access to the default data space that's enabled on the Data Cloud Architect permission set. However, providing service reps access to the default data space is recommended when your knowledge articles aren't included in your plans. You can grant default data space access through either the knowledge custom permission sets or the standard Service Assistant permission sets. See [Default Data Space Access](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_associate_perm_sets.htm&language=en_US&type=5).

Review Your Knowledge Grounding Setup

- Make sure your articles are public and published. Knowledge articles that are publicly available have IsVisibleInPkb set to True.
- Make sure you have Show Sources enabled in your data library configuration. Without Show Sources, a dynamic plan step doesn't display its per-step Sources section or citations.
- Make sure your data library has your latest knowledge base information by rebuilding the search index. Although your data library search index refreshes every day, manually rebuild it to sync your data library with your latest knowledge base updates. We recommend rebuilding your search index when you add, modify, or remove knowledge articles. See [Rebuild a Search Index Configuration](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_rebuild_search_index.htm&type=5&language=en_US).
- Double-check your data category settings and access. Make sure that your data categories are visible and that any data categories set for your knowledge articles match the data category filtering set in the Knowledge tab of your data library.
- Review your articles to make sure that the structure and format match the identifying and content fields you've set in your data library. Identifying fields search your knowledge base to find relevant articles that match the record details. Content fields extract key information from the knowledge articles to create plan steps.
    - For identifying fields, select fields that provide a concise summary of the article, such as Title, Summary, and Question.
    - For content fields, select the fields that have the most content, such as Answer and Detail.
    - Apply any custom knowledge fields to your identifying and content field configuration.
- Review or add a knowledge article Summary to briefly describe the article and its scope. A summary improves search results. Include phrases that are commonly found in the record details to describe the issue or request.
- Make sure the content of your articles contains keywords and information related to the record.

Record Content

- For cases, review the case subject, description, and fields set in your Service AI Grounding configuration to confirm there's enough information in each field and that the information is relevant to the knowledge articles you expect to show. Review the case comments and case feed if you've selected those as grounding sources. Make sure the information is relevant and doesn't conflict with the knowledge articles you expect to show.
- For messaging sessions, review the conversation transcript to confirm the messages include specific details and keywords that relate to the knowledge articles you expect to show. Because the plan grounds in the transcript, send messages that reflect the issue so Service Assistant retrieves and cites the relevant articles.

Targeted Error Message Troubleshooting

- I couldn't find any sources to cite. Because a dynamic plan can't be redrafted, continue the conversation or update the record to prompt a new step, then confirm the citation shows. If the issue continues, ask your Salesforce admin to contact Salesforce Customer Support for help with the data library retriever.
- We couldn't show any sources. Ask your Salesforce admin to contact Salesforce Customer Support for help with the data library retriever.

For more setup and testing details, see [Set Up Knowledge Grounding](https://help.salesforce.com/s/articleView?id=service.sp_ka_setup.htm&type=5&language=en_US) and [Troubleshooting Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_test_knowledge.htm&type=5&language=en_US).