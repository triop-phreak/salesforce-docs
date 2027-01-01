---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3964bb2fed899ad3ee179c5b988458579b55d8b21f97cc11e2ed7bd67736dac5
title: Generate Tests from Subagents and Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_studio_testing_center_topics_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_topics_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a159d67b5abd3ae2f1b2aefc04b470a773d8a33ddc11367d10bce102fb01486
description: Evaluate how well your agent handles key subagents and actions. Generate relevant, test-ready utterances by using your subagent and action metadata as well as information from connected data libraries.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Generate Tests from Subagents and Actions

Evaluate how well your agent handles key subagents and actions. Generate relevant, test-ready utterances by using your subagent and action metadata as well as information from connected data libraries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_studio_testing_center_topics_actions__image_ewv_dvs_c3c"><!-- --></a>
              <div><img id="agent_studio_testing_center_topics_actions__image_ewv_dvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/checkmark.png" alt="green checkmark"></div>
              <p style="margin-bottom:0;"><strong>This article applies to:</strong></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">New Testing Center in Agentforce Studio (Beta)</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_studio_testing_center_topics_actions__image_qxv_cvs_c3c"><!-- --></a>
              <div><img id="agent_studio_testing_center_topics_actions__image_qxv_cvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/crossmark.png" alt="red crossmark"></div>
              <p style="margin-bottom:0;"><strong>This article doesn’t apply to:</strong></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Legacy Agentforce Testing Center in Setup</td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d145227e123">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145227e123 ">To create tests in the Testing Center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145227e123 ">
              <p>Manage Agentforce Grids</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Agentforce Testing</p>
            </td>

          </tr>
        </tbody>
      </table>

To get started select the subagents you want to test, define the test focus with a brief test scenario, and have the system generate test cases. Test cases are formatted as conversations, enabling evaluation at both the single-utterance and multi-turn conversation level.

1. For conversation-level testing, under **Select Conversation Output**, choose how conversations are delivered to your agent.
    
    ![Data step in testing center for conversation level output with text only select.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/testing_center/agent_studio_testing_generate_convo_level_test.png)
    
    - Text only. Conversations are delivered as text.
    - Text and voice. Conversations are delivered as text and as audio. Results include an audio recording of the simulated conversation.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
    
    Note Agentforce Employee Agents support only text outputs in the Testing Center.
2. Under **Select Customer Personas**, choose the persona that best matches your expected user base. Customer personas simulate real-world conditions such as background noise, natural conversation flow, accents and phonetic spelling, incomplete information, and verification issues.
3. Optional. To change how the simulated user behaves, under **Customize Persona Prompt**, edit the persona description. Your description replaces the default, and it is added to each test case that it generates.
    
    **How can I write a good persona description?**
    
    Starting from the default description, describe how the user persona communicates. This includes their tone, vocabularu, and how much detail they give. Consider user reactions to agent questions, confirmations, or when the agent can't help.
    
    Keep the description about the user, not the test scenario. Because the description is added to every test case that Testing Center generates, anything specific to one test scenario applies to all of them.
    
    Don't include realy customer names or other personal data.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
    
    Note Persona descriptions are processed through the Einstein Trust Layer, so Trust Layer protections and policies can apply. For more details, see [Trust and Agentforce](https://help.salesforce.com/s/articleView?id=ai.copilot_trust.htm&type=5&language=en_US).
4. To create test cases from subagents and actions, select **Generate test cases based on subagents and actions**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
    
    Note Test cases are drafted in the Agentforce Agent's default language. For supported languages, see [Considerations for Testing Center](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center_considerations.htm&type=5&language=en_US).
5. Specify how many test cases you want to generate. You can generate up to 200 test cases at a time.
6. Enter a test scenario to help guide the AI model about the purpose and scope of your testing.
    
    **How does the test scenario influence my tests?**
    
    The test scenario is included in the prompt and guides how your test cases are generated by defining the test focus or theme. Keywords and phrases in the test scenario help narrow the information that tests are built around, which is especially useful when your agent is linked to multiple sources like articles or PDFs.
    
    While you can’t customize the format or complexity of tests in the test scenario, you can help define the test focus by using relevant terms and phrases. Although perfect grammar isn’t required, using complete sentences to write out the test scenario helps both AI and human reviewers understand your intent and improves the output's relevance.
    
    The test scenario is for focus and scope, not configuration. Don't include a test case count, a specific subagent name, or instructions that restate the task like "generate test cases" or "test the agent."
7. Select the subagents that you want to test. Click **Next**.
    
    **How do I select which subagents and actions to test?**
    
    Agentforce Testing Center identifies the subagents and actions accessible to the agent that you're testing and uses this information to create targeted test cases. Test utterances are drafted based on the subagent and action instructions, aiming to trigger the agent to select them. When your agent receives and processes an utterance, Testing Center confirms that the agent correctly selected the intended subagent and action.
    
    Choose subagents based on what you want to learn:
    
    - To assess your agent's overall effectiveness, select all available subagents. This gives you a broad understanding of your agent's performance, so you can pinpoint areas of weakness and prioritize more targeted testing before deployment.
    - To validate changes to a specific subagent or action, select only that subagent. For example, if you've updated the "Refund Request" subagent, isolate tests to that subagent to confirm that the changes function as intended.
    - To test a business area end to end, select a cluster of related subagents. For example, select Order Status, Cancel Order, and Modify Order to test how your agent handles a customer's order-related queries.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Generative AI can generate test cases for Account, Lead, Opportunity, and Contact objects. With specific instructions in the test scenario, it can also create test cases for custom objects and the Answer Questions with Knowledge action. For example, for custom objects, use a test scenario similar to this: “Generate test cases for \[custom object name\]. Sample utterances are: \[sample utterance related to custom object\], \[sample utterance related to custom object\].” To have AI create test cases for the Answer Questions with Knowledge action, use a test scenario similar to this: “Generate test cases for the Answer Questions with Knowledge action. Use the following knowledge articles for generating tests: \[title of an article\], \[title of an article\].”