---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58b40261b62bbe3129f2901a184dc2d9424d38d62378983ad2454d7bfb53b037
title: Test Prompt Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_studio_testing_center_prompt_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_prompt_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e185ff1b688d13c77b92e8b3399d85324a6094155ca5e8feed812f243415dbf8
description: Evaluate your prompt templates at scale with batch testing in Agentforce Studio Testing Center. Upload test data, select scorers, and run evaluations across many inputs at once.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Test Prompt Templates

Evaluate your prompt templates at scale with batch testing in Agentforce Studio Testing Center. Upload test data, select scorers, and run evaluations across many inputs at once.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_studio_testing_center_prompt_templates__image_ewv_dvs_c3c"><!-- --></a>
            <div><img id="agent_studio_testing_center_prompt_templates__image_ewv_dvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/checkmark.png" alt="green checkmark"></div>
            <p style="margin-bottom:0;"><strong>This article applies to:</strong></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">New Testing Center in Agentforce Studio (Beta)</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_studio_testing_center_prompt_templates__image_qxv_cvs_c3c"><!-- --></a>
            <div><img id="agent_studio_testing_center_prompt_templates__image_qxv_cvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/crossmark.png" alt="red crossmark"></div>
            <p style="margin-bottom:0;"><strong>This article doesn't apply to:</strong></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Legacy Agentforce Testing Center in Setup</td>

        </tr>
      </tbody>
    </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

In Prompt Builder, you can test a prompt template with a single input at a time. Batch testing in Agentforce Studio Testing Center lets you evaluate a template across many inputs at once, so you can quickly identify gaps, inconsistencies, and edge cases before they affect users.

To run a batch test, you create a test suite for the prompt template version you want to evaluate, download a CSV template, fill in your test cases, and upload it. After uploading your data, select scorers to define how responses are evaluated. Scorers check dimensions like coherence, completeness, factuality, and instruction following.

#### See Also

- [Use Test Results](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center_use_test_results.htm&release=264.0.0&type=5 "After a test run completes, review evaluation scores to identify where your agent or prompt template is falling short. Understand what each scorer measures, how scores are calculated, and what to do when results are low .")
- [_Salesforce Help_: Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_intro.htm&type=5&language=en_US)