---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a9eb209e3e9b110b549ec388289aabd5810f89fe33f6ab6553b27b1be2889ca
title: Create a Test Suite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_studio_testing_center_create_suite.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_create_suite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19750bb3b4a943267ed27a6cfb927bf224982040db0f9afa2d57684b4d427806
description: A test suite is the starting point for evaluating your agent. Name your test suite, select the agent to test, and choose whether you're evaluating individual responses or full end-to-end conversations.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Create a Test Suite

A test suite is the starting point for evaluating your agent. Name your test suite, select the agent to test, and choose whether you're evaluating individual responses or full end-to-end conversations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_studio_testing_center_create_suite__image_ewv_dvs_c3c"><!-- --></a>
              <div><img id="agent_studio_testing_center_create_suite__image_ewv_dvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/checkmark.png" alt="green checkmark"></div>
              <p style="margin-bottom:0;"><strong>This article applies to:</strong></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">New Testing Center in Agentforce Studio (Beta)</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_studio_testing_center_create_suite__image_qxv_cvs_c3c"><!-- --></a>
              <div><img id="agent_studio_testing_center_create_suite__image_qxv_cvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/crossmark.png" alt="red crossmark"></div>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73704e123">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73704e123 ">To create tests in the Testing Center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73704e123 ">
              <p>Manage Agentforce Grids</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Agentforce Testing</p>
            </td>

          </tr>
        </tbody>
      </table>

1. To begin tests from Agentforce Studio, select **Tests**. You’ll see your existing test suites including the agent and version each suite is configured to test. To create a test suite, select **New Suite**.
2. Enter a name. Optionally, add a description.
    
    ![A new test suite with the conversation level testing scope selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/testing_center/agent_studio_testing_new_suite_convo_level.png)
3. Select the agent and version you want to test.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
    
    Note Agent version and testing considerations:
    
    - The agent you select to test impacts the test conditions, type, and data available for testing. To generate test scenarios from your knowledge base, the agent must be linked to a data library containing that information. Similarly, to generate tests for subagents or actions, the agent must be assigned those subagents and actions.
    - The version selector defaults to the latest version of your agent. To test a different version, select it from the dropdown.
    - Switching versions clears the current results in the test worksheet, but previous results remain available in test run history.
    - Your agent version must be committed to appear in the Testing Center.
    - Draft agent versions and Agentforce Employee Agents aren't supported for conversation-level testing.
4. Under **Test Scope**, select how much of the interaction you want to measure and score.
    
    - Turn-Level. Evaluates a single agent response in isolation. Use turn-level testing to validate prompt changes, verify reasoning quality at a specific step, or confirm accurate knowledge retrieval.
    - Conversation-Level. Evaluates a full multi-turn conversation from start to finish. Use conversation-level testing to assess whether your agent achieves the user's goal across an entire interaction.
5. Click **Next**.