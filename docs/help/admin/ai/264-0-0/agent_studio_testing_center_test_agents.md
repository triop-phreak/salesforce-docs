---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c2708fb8dfe047089ba6e692f2d08fbd2b6b885fbbf58dc89f124780457bc18
title: Test Agents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_studio_testing_center_test_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_test_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c36157f18b5b282991d97cb3ebcdde96eabe7cdfc4909068ab72e772b95bcb05
description: Test your AI agents at scale with a flexible, AI-driven testing workflow in Agentforce Studio Testing Center. Build test suites, generate test cases, and run evaluations across many scenarios at once in a spreadsheet-inspired interface designed to help you validate and debug agent conversations.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Test Agents

Test your AI agents at scale with a flexible, AI-driven testing workflow in Agentforce Studio Testing Center. Build test suites, generate test cases, and run evaluations across many scenarios at once in a spreadsheet-inspired interface designed to help you validate and debug agent conversations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_studio_testing_center_test_agents__image_ewv_dvs_ta"><!-- --></a>
            <div><img id="agent_studio_testing_center_test_agents__image_ewv_dvs_ta" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/checkmark.png" alt="green checkmark"></div>
            <p style="margin-bottom:0;"><strong>This article applies to:</strong></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">New Testing Center in Agentforce Studio (Beta)</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="agent_studio_testing_center_test_agents__image_qxv_cvs_ta"><!-- --></a>
            <div><img id="agent_studio_testing_center_test_agents__image_qxv_cvs_ta" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/crossmark.png" alt="red crossmark"></div>
            <p style="margin-bottom:0;"><strong>This article doesn't apply to:</strong></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Legacy Agentforce Testing Center in Setup</td>

        </tr>
      </tbody>
    </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

Testing agents in Agentforce Studio Testing Center lets you simulate conversations at scale and evaluate how your agent responds across many inputs at once. Instead of testing one scenario at a time, you build a test suite, provide test cases, and run the whole set together. Scorers automatically evaluate each response so you can quickly identify where your agent is falling short before it reaches users.

To build test cases, you can fast-track with AI-generated scenarios based on your agent's specific subagents and actions, or use data linked through an Agentforce Data Library. You can also manually craft and upload your own test cases, or automate test runs using the Testing Center API to integrate testing into your development workflow.

After generating test cases, select from built-in scorers or develop custom scorers tailored to your business needs. Track test history and manage all your test suites from the same spreadsheet-inspired interface.