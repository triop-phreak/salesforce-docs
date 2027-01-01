---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2b173defa83b3e2b5ca42bc28e83a81ce0117364f068f16b2c19960506f4e2a
title: Create a Test
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_testing_center_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_testing_center_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0dc77973663a7f935b0c99a1c98c743806bac4845f7c625d8f1a65f198feb5d1
description: Fast-track your testing with AI generated testing scenarios or create and upload your own. Test your agents against ‌subagents and actions or data available in Agentforce Data Library.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Create a Test

Fast-track your testing with AI generated testing scenarios or create and upload your own. Test your agents against ‌subagents and actions or data available in Agentforce Data Library.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_testing_center_create__image_ewv_dvs_c3c"><!-- --></a>
              <div><img id="agent_testing_center_create__image_ewv_dvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/checkmark.png" alt="green checkmark"></div>
              <p style="margin-bottom:0;"><strong>This article applies to:</strong></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Legacy Agentforce Testing Center in Setup</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_testing_center_create__image_qxv_cvs_c3c"><!-- --></a>
              <div><img id="agent_testing_center_create__image_qxv_cvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/crossmark.png" alt="red crossmark"></div>
              <p style="margin-bottom:0;"><strong>This article doesn’t apply to:</strong></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">New Testing Center in Agentforce Builder (beta)</td>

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80666e121">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80666e121 ">To create tests in the Testing Center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80666e121 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Testing Center, and then select **Testing Center**.
2. Select **New Test**. Or to begin tests from Agentforce Builder, select **Batch Test**.
    
    When you initiate tests from Agentforce Builder, you can include the Agentforce Builder conversation history in AI-generated test scenarios.
3. Enter a name and select the agent you want to test. Optionally, add a description. Click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
    
    Note The agent you select can impact the test conditions and data available for testing. To generate test scenarios from your knowledge base, the agent needs to be linked to the data library containing the information you want to include in the tests.

#### See Also

- [_Video_: Test an AI Agent in Agentforce Testing Center](https://salesforce.vidyard.com/watch/UAtqTg67xRFS6jeAuZHt8w)
- [Explore Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_explore.htm&release=264.0.0&type=5 "The Legacy Agentforce Builder is a visual workspace for creating, customizing, and managing agents that support both employee and customer use cases. Use the builder to create agents for helpdesk, deal support, or product assistance and define how they communicate and perform actions. The builder provides a unified workspace for streamlined configuration and testing.")
- _Trailhead_: Introduction to Agentforce Builder