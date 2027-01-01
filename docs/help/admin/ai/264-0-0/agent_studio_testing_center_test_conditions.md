---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8d4e32cd39e6666a834b98335078f80766355719e4aea6da6624e5af6044846
title: Define Test Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_studio_testing_center_test_conditions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_test_conditions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4efb5393e810b13b5a5be8b9e0eceba2b9d3f590520e3f5f23d5186f104f9ea
description: Choose how your agent accesses data during testing and configure optional conditions like conversation history and context variables to simulate more realistic interactions.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Define Test Conditions

Choose how your agent accesses data during testing and configure optional conditions like conversation history and context variables to simulate more realistic interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_studio_testing_center_test_conditions__image_ewv_dvs_c3c"><!-- --></a>
              <div><img id="agent_studio_testing_center_test_conditions__image_ewv_dvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/checkmark.png" alt="green checkmark"></div>
              <p style="margin-bottom:0;"><strong>This article applies to:</strong></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">New Testing Center in Agentforce Studio (Beta)</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_studio_testing_center_test_conditions__image_qxv_cvs_c3c"><!-- --></a>
              <div><img id="agent_studio_testing_center_test_conditions__image_qxv_cvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/crossmark.png" alt="red crossmark"></div>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78087e123">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78087e123 ">To create tests in the Testing Center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78087e123 ">
              <p>Manage Agentforce Grids</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Agentforce Testing</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important Conversation history appears only as a column in the downloadable CSV template and isn't factored into generated test cases.

1. Under Data Access Mode, select **Live Data** or **Mocked Data**.
    
    ![Data access mode with Live Mode selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/testing_center/agent_studio_testing_data_mode.png)
    
    - Live data. Runs your tests against your active Salesforce environment, including real CRM data, actions, and external service connections. Because the agent behaves exactly as it would in production, live data testing is the most reliable way to catch issues with system latency, cross-service dependencies, and data retrieval before you deploy. Use live data for final validation and pre-deployment sign-off.
    - Mocked data. Runs your tests in an isolated environment that doesn't connect to external services or affect your active org. This makes it faster and safer to iterate: you can test conversation logic, refine instructions, and run repeated test cycles without worrying about side effects or consuming live service calls. Use mocked data when you're still developing or refining your agent.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
    
    Note Conversation-level testing doesn't support mocked data.
2. To add a conversation history to your tests, select **Include conversation history**. A column is added for the conversation to your CSV template, where you can add the utterances that you want to test.
3. To pass data to your agent or target your tests, select **Include context variables**. Select the context variables you want to use, and then enter a value for each one.
    
    ![The data step with context variables selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/testing_center/agent_testing_center_context_variables.png)
    
    Context variables are available for both turn-level and conversation-level tests, and they map to fields on objects associated with the agent. Set values such as a contact ID or end user language so that your agent has the data it needs to complete each test. Without that data, your agent can fail a test even when its instructions are correct, similar to a missing pre-chat form value. You can also set values, such as a specific region or customer tier, to see how your agent responds in that scenario.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
    
    Note When you include context variables, Testing Center adds a column for each variable to your CSV template or the test suite grid and fills in the value you entered in every row. Before you run your tests, you can change the value for individual rows in the grid or in your CSV file.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_warning.png)
    
    Warning Testing Center doesn't validate context variable values, so check the data type before you run your tests.
4. Click **Next**.