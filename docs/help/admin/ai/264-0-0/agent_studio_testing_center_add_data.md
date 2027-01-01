---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e56fc9f2140634451213cb371648aa2cb991b02637228b281c50fce644e28b14
title: Select Your Test Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_studio_testing_center_add_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_add_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fea0503c63f6b314efa1f4905eeed4cd5e2685dac5ddbd2b1d97ca64b41c15dc
description: "Evaluate your agent's performance by using AI-generated test cases or uploading your own test cases in a CSV template. AI-generated test cases offer two data options: generating tests based on subagents and actions, or generating tests based on the knowledge available to the agent via an Agentforce Data Library."
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Select Your Test Data

Evaluate your agent's performance by using AI-generated test cases or uploading your own test cases in a CSV template. AI-generated test cases offer two data options: generating tests based on subagents and actions, or generating tests based on the knowledge available to the agent via an Agentforce Data Library.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_studio_testing_center_add_data__image_ewv_dvs_c3c"><!-- --></a>
            <div><img id="agent_studio_testing_center_add_data__image_ewv_dvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/checkmark.png" alt="green checkmark"></div>
            <p style="margin-bottom:0;"><strong>This article applies to:</strong></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">New Testing Center in Agentforce Studio (Beta)</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_studio_testing_center_add_data__image_qxv_cvs_c3c"><!-- --></a>
            <div><img id="agent_studio_testing_center_add_data__image_qxv_cvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/crossmark.png" alt="red crossmark"></div>
            <p style="margin-bottom:0;"><strong>This article doesn't apply to:</strong></p>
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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150780e119">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150780e119 ">To create tests in the Testing Center:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150780e119 ">
            <p>Manage Agentforce Grids</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Manage Agentforce Testing</p>
          </td>

        </tr>
      </tbody>
    </table>

## How Do I Select My Test Data?

Each testing approach helps you simulate real-world interactions and catch issues early, but some are more useful than others depending on your testing goals.

Subagents and actions test cases are formatted as conversations, enabling evaluation at both the single-utterance and multi-turn conversation level. We recommend generating subagents and actions tests to evaluate how your agent handles specific intents or workflows, especially after making updates or before launching an agent. This approach checks that the agent triggers the correct behaviors based on user utterances.

Knowledge-based test cases are formatted as question-and-answer style utterances taken from the knowledge information available to the agent. We recommend generating knowledge-based tests to verify that your agent delivers accurate, content-driven responses from connected knowledge sources, such as articles or PDFs. This approach is ideal for confirming that important information, like company policies or product specifications, is correctly retrieved and communicated.

If you need more control, download the provided CSV template, fill it with your custom test scenarios, and upload it. This approach is best for tailored testing or validating specific business logic.