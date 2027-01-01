---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a123a2f3b48ac984987a1cea85a79d0a893c1447453cfdc37662c8488c9754db
title: Set Up and Run Tests in Agentforce Studio (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_studio_testing_center_setup_tests.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_setup_tests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b3f59bb06a33a0a252a8957ed8d29248a962e5825645c91b1c85b13fea8f175
description: Use Testing Center in Agentforce Studio (Beta) to test AI agents or prompt templates at scale. Test agents by simulating conversations across many scenarios at once. Or, test prompt templates by running batch evaluations across many inputs. Apply scorers to quickly evaluate responses and identify quality issues.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Set Up and Run Tests in Agentforce Studio (Beta)

Use Testing Center in Agentforce Studio (Beta) to test AI agents or prompt templates at scale. Test agents by simulating conversations across many scenarios at once. Or, test prompt templates by running batch evaluations across many inputs. Apply scorers to quickly evaluate responses and identify quality issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_studio_testing_center_setup_tests__image_ewv_dvs_c3c"><!-- --></a>
            <div><img id="agent_studio_testing_center_setup_tests__image_ewv_dvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/checkmark.png" alt="green checkmark"></div>
            <p style="margin-bottom:0;"><strong>This article applies to:</strong></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">New Testing Center in Agentforce Studio (Beta)</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_studio_testing_center_setup_tests__image_qxv_cvs_c3c"><!-- --></a>
            <div><img id="agent_studio_testing_center_setup_tests__image_qxv_cvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/crossmark.png" alt="red crossmark"></div>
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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104764e119">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104764e119 ">To create tests in the Testing Center:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104764e119 ">
            <p>Manage Agentforce Grids</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Manage Agentforce Testing</p>
          </td>

        </tr>
      </tbody>
    </table>

![New test suite menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/testing_center/testing_center_select_type.png)

Testing Center in Agentforce Studio supports two types of batch testing: Test Agents or Test Prompt Templates.

 
| If you want to test... | Use... |
| --- | --- |
| An AI agent's conversations and responses | [Test Agents](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_test_agents.htm&release=264.0.0&type=5 "Test your AI agents at scale with a flexible, AI-driven testing workflow in Agentforce Studio Testing Center. Build test suites, generate test cases, and run evaluations across many scenarios at once in a spreadsheet-inspired interface designed to help you validate and debug agent conversations."). Test your agent across many conversation scenarios at once. You can write test cases manually, generate them from your agent's subagents, actions, or knowledge sources, or automate runs with the API. Then, evaluate responses with built-in and custom scorers. |
| A prompt template's output quality | [Test Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_prompt_templates.htm&release=264.0.0&type=5 "Evaluate your prompt templates at scale with batch testing in Agentforce Studio Testing Center. Upload test data, select scorers, and run evaluations across many inputs at once."). Test your prompt templates across many inputs at once. Upload a CSV with your test cases and select scorers. Then, evaluate how the template responds to each input. |