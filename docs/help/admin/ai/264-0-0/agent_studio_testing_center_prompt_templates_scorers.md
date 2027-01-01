---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d41e27b67e976e11dddd0de9f5f0c0395dbedfb6e46d73a819c75178069ee962
title: Select Prompt Template Scorers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_studio_testing_center_prompt_templates_scorers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_prompt_templates_scorers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1db09faf4d5f3446d1d56709d0bbcd6fb6ab22626ce0bd27d75b8d7adbff21cf
description: Choose the scorers you want to apply to your test cases. Each scorer evaluates a different dimension of your prompt template's output and returns a pass or fail result.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Select Prompt Template Scorers

Choose the scorers you want to apply to your test cases. Each scorer evaluates a different dimension of your prompt template's output and returns a pass or fail result.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91928e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91928e78 ">To create tests in the Testing Center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91928e78 ">
              <p>Manage Agentforce Grids</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Agentforce Testing</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Select the scorers you want to apply to your test cases.
    
    ![The setup wizard with the scorers options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/testing_center/testing_center_prompt_scorers.png)
    
    For information about how to view scores and LLM judge reasoning after a run, see [Use Test Results](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center_use_test_results.htm&release=264.0.0&type=5 "After a test run completes, review evaluation scores to identify where your agent or prompt template is falling short. Understand what each scorer measures, how scores are calculated, and what to do when results are low .").
    
     
    | Scorer | Description |
    | --- | --- |
    | Coherence | Returns a pass or fail based on whether the response is logically structured, easy to follow, and free of grammatical errors. A pass means the response communicates clearly; a fail indicates the response may be confusing, disjointed, or difficult to read. |
    | Conciseness | Returns a pass or fail based on whether the response is appropriately brief without sacrificing accuracy. A pass means the response avoids unnecessary length; a fail indicates the response may be verbose or padded with irrelevant content. |
    | Completeness | Returns a pass or fail based on whether the response fully addresses the query by including all necessary information. A pass means the response covers what was asked; a fail indicates the response omits key information or only partially addresses the input. |
    | Factuality | Returns a pass or fail based on whether the information in the response is factually correct. A pass means the response contains accurate information; a fail indicates the response contains errors or unsupported claims. |
    | Instruction Following | Returns a score of 1, 3, or 5 based on how closely the response follows the instructions defined in the prompt template. A score of 5 (High) means the response fully followed the instructions. A score of 3 (Uncertain) means adherence can't be conclusively determined. A score of 1 (Low) means the response deviated from the instructions. |
    | Response Match | Returns a score based on how closely the prompt template's response matches the expected output you provided. Uses a judge LLM to compare the response against your Expected Output column. A higher score indicates a closer match. To run this scorer, you must include an Expected Output column in your CSV. |
2. Click **Save**.
    
    The test suite is created and appears in the grid view. To run it, open the test suite and click **Run Test**.

#### See Also

- [Use Test Results](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center_use_test_results.htm&release=264.0.0&type=5 "After a test run completes, review evaluation scores to identify where your agent or prompt template is falling short. Understand what each scorer measures, how scores are calculated, and what to do when results are low .")
- [_Salesforce Help_: Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_intro.htm&type=5&language=en_US)