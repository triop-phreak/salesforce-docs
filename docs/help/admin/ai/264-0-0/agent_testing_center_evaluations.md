---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9e7734ddc4a1ea692c87031c299c4640e81d681796a71703defe74c6ea8e0f5
title: Choose Evaluations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_testing_center_evaluations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_testing_center_evaluations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79f10c0b26de298855b9dd05b75c29612092e62a16ad44866ed3ebf9eb8d1a9b
description: Evaluations measure your AI agent’s performance across key areas. Default evaluations include response accuracy, subagent assertion, and action assertion. To better match your testing goals, you can add quality-focused evaluations like completeness, coherence, conciseness, latency, and instruction adherence. Selecting the right mix of evaluations gives you the insights you need to strategically refine and improve your agent.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Choose Evaluations

Evaluations measure your AI agent’s performance across key areas. Default evaluations include response accuracy, subagent assertion, and action assertion. To better match your testing goals, you can add quality-focused evaluations like completeness, coherence, conciseness, latency, and instruction adherence. Selecting the right mix of evaluations gives you the insights you need to strategically refine and improve your agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_testing_center_evaluations__image_ewv_dvs_c3c"><!-- --></a>
              <div><img id="agent_testing_center_evaluations__image_ewv_dvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/checkmark.png" alt="green checkmark"></div>
              <p style="margin-bottom:0;"><strong>This article applies to:</strong></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Legacy Agentforce Testing Center in Setup</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_testing_center_evaluations__image_qxv_cvs_c3c"><!-- --></a>
              <div><img id="agent_testing_center_evaluations__image_qxv_cvs_c3c" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/crossmark.png" alt="red crossmark"></div>
              <p style="margin-bottom:0;"><strong>This article doesn’t apply to:</strong></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">New Testing Center in Agentforce Studio (Beta)</td>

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d179865e123">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179865e123 ">To create tests in the Testing Center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179865e123 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

1. Select the evaluations you want the test to run. Default evaluations are always tested, but you can select Response Quality Metrics to focus your tests on specific areas. Response quality evaluations measure the Agentforce Testing Center's three key quality criteria: accuracy (correct information), relevance (addressing intent and context), and voice and tone (assessing style and brand alignment).
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:40.98360655737705%">
              <col style="width:59.01639344262295%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Evaluation</strong></td>

                <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Definition</strong></td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;"><strong>Default Evaluations</strong></td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Response Evaluation</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>We send the test utterance to the agent and record the response. An LLM judge
                    determines the expected response, compares it to the agent's response, and assigns a
                    score. </p>
                  <p style="margin-bottom:0;">The Expected Response field should reflect the response you expect the
                    agent to give. A common mistake is including instructions about the response like "the
                    agent should mention the order number and be polite." This produces inaccurate
                    scores.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Subagent Assertion</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">AI-generated test utterances are designed to trigger your agent to select their
                  assigned subagents. So, the subagent assertion evaluation determines if your agent selected the
                  correct subagents based on the utterance. </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Action Assertion</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Similar to the subagent assertion, AI-generated test-utterances are designed to trigger
                  your agent to select specific actions. The action assertion checks that the agent selects
                  the right actions and includes all of the expected actions based on the utterance.
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;"><strong>Response Quality Evaluations</strong></td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Completeness</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Checks whether the agent sufficiently covered the desired content, including all
                  important pieces of information that are expected from the utterance.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Coherence</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Assesses if the response was transformed into grammatically correct, conversational
                  language. For example, if information has been taken from Salesforce objects and delivered
                  as raw data like JSON structures.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Conciseness</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Evaluates if the response is short but accurate.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Latency</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Test execution time, measured in milliseconds. </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Instruction Adherence</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Checks how well the agent interprets and fully follows the subagent instructions,
                  addressing key points and providing required information. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_guardrails_instruction_adherence.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Learn more about Instruction Adherence in
                      Help.</u></a></td>

              </tr>
            </tbody>
          </table>
2. Check over your test selections and click **Save & Run**. Generating tests consumes credits, so make sure you are happy with your configuration before running.

When Agentforce finishes generating the tests, they’ll appear in the Testing Center. When the status is Ready to Run, to run the tests directly click **Run Tests**, or download them as a CSV to make edits. After editing, upload the CSV back into the Testing Center to run tests on your updated cases.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note

Generative AI can generate test cases for Account, Lead, Opportunity, and Contact objects. With specific instructions in the description, it can also create test cases for custom objects and the Answer Questions with Knowledge action. For example, for custom objects, use a description similar to this: “Generate test cases for \[custom object name\]. Sample utterances are: \[sample utterance related to custom object\], \[sample utterance related to custom object\].” To have AI create test cases for the Answer Questions with Knowledge action, use a description similar to this: “Generate test cases for the Answer Questions with Knowledge action. Use the following knowledge articles for generating tests: \[title of an article\], \[title of an article\].”

#### See Also

- [_Video_: Test an AI Agent in Agentforce Testing Center](https://salesforce.vidyard.com/watch/UAtqTg67xRFS6jeAuZHt8w)
- [Instruction Adherence](https://help.salesforce.com/s/articleView?id=ai.agent_guardrails_instruction_adherence.htm&release=264.0.0&type=5 "Instruction adherence is an agent guardrail that evaluates how well your agents interpret subagent instructions when generating responses.")