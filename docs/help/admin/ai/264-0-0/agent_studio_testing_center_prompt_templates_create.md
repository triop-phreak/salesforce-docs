---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ba7850e6676b7888a4b302823b143d9334211eb22feb7aa7d32a87735af3de2
title: Create a Prompt Template Test Suite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_studio_testing_center_prompt_templates_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_prompt_templates_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c93faae5a48c554e5dff480a0f0f9887860ff9190f102a33c16948ecb7415f2a
description: Start a batch test by naming your test suite and selecting the prompt template and version you want to evaluate.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Create a Prompt Template Test Suite

Start a batch test by naming your test suite and selecting the prompt template and version you want to evaluate.

### Required Editions

You have a published prompt template with at least one active version.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54082e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54082e81 ">To create tests in the Testing Center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54082e81 ">
              <p>Manage Agentforce Grids</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Agentforce Testing</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Agentforce Studio, go to **Tests**.
2. Click the **New Test Suite** dropdown and select **Prompt Template**.
    
    ![The New Test Suite wizard open on the Details step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/testing_center/testing_center_prompt_template_create.png)
3. Enter a **Test Name** and, optionally, a **Description**.The **API Name** generates automatically.
4. Under **Prompt Template**, search for and select the template you want to test, then select the **Prompt Template Version**.
5. Click **Next**.

#### See Also

- [Use Test Results](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center_use_test_results.htm&release=264.0.0&type=5 "After a test run completes, review evaluation scores to identify where your agent or prompt template is falling short. Understand what each scorer measures, how scores are calculated, and what to do when results are low .")
- [_Salesforce Help_: Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_intro.htm&type=5&language=en_US)