---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3af1a75e578dd5563842fd3ad10458f7798124967553d3b8c40e56c92ea6772
title: Build and Test Observability Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_observability_build_test_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_observability_build_test_tools.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 063ca20dad384fb55ec1ea431205e871b5b001e01b2b72f40acb5be98f654514
description: Build and Test tools let you observe agent behavior during development, before production traffic exists. Testing in Agentforce Builder enables you to iterate quickly on individual conversations, while Testing Center automates testing at scale.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Build and Test Observability Tools

Build and Test tools let you observe agent behavior during development, before production traffic exists. Testing in Agentforce Builder enables you to iterate quickly on individual conversations, while Testing Center automates testing at scale.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

Build & Test tools let you observe agent behavior during development, before production traffic exists. Testing in Builder enables you to iterate quickly on individual conversations, while Testing Center automates testing at scale and across a range of inputs.

## Agentforce Builder

Agentforce Builder is where you develop and iterate on your agent before it's ready for broader testing or deployment. Preview lets you run test conversations in real time and observe exactly how the agent responds. You can preview conversations in simulate or live test mode:

- Simulate mimics basic agent conversational behavior without writing or modifying data. Use this to validate quick adjustments without touching live records.
- Live Test executes actions against real data end-to-end. Use this when you need to confirm that actions fire correctly and records update as expected. This mode gives you the most complete picture of your agent's actual behavior.

For each preview conversation, Builder gives you several tools to investigate what happened. Results are session-level and immediate including subagent routing, action execution, and response quality for the conversation under test. Start with the Interaction Summary, then go deeper as needed.

**Interaction Summary**

The starting point for any preview investigation. Available for each conversational turn during the conversation — you don't need to wait until it's complete. It provides a high-level overview of the steps your agent took to generate a response, including the result of each. Hover over any step for more details. It also includes an AI-generated explanation of your agent's process, which helps put the steps in context. If you're not sure what a result means, Agentforce can explain your agent's behavior, suggest next steps, or make agent fixes. When something looks wrong here, the Trace tab goes into more detail.

**Trace tab**

Shows full trace data for that step including each agent event, time elapsed, and technical details. Drill into any agent event to open a JSON view of the agent's full LLM prompt, including system prompts.

To preview and test your agent in Agentforce Builder, see [Agentforce Builder Testing](https://help.salesforce.com/s/articleView?id=ai.agent_preview_and_test.htm&release=264.0.0&type=5 "Manual testing, like you do in Agentforce Builder, is the starting point for validating your agent’s performance. It offers a detailed, step-by-step evaluation of your agent's interactions and utterances and is especially effective for confirming configurations and exploring how the agent responds to different inputs. Throughout the agent lifecycle, plan to revisit manual testing in Agentforce Builder, especially after making changes to your agent.").

## Testing Center & Scorers

Testing Center is where the pre-deployment side of the observability loop takes shape. It's where you confirm your agent performs at scale before customers are involved, establish the quality and performance baselines you'll compare production signals against, and define the scorers that carry forward into Analytics after deployment, closing the loop between pre- and post-deployment data signals.

In Testing Center you can test subagent behavior, action execution, knowledge retrieval, prompt templates, and custom criteria specific to your requirements. The test results surface response quality, subagent and action correctness, instruction adherence, and latency, all pre-deployment, per test case.

**Scorers**

Scorers are the evaluation criteria Testing Center uses to assess agent output. Many map directly to the metrics you'll monitor in [Agent Analytics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_setup.htm&type=5&language=en_US), and custom scorer configurations carry forward as production KPIs after deployment.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25.53191489361702%">
          <col style="width:31.914893617021274%">
          <col style="width:42.5531914893617%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56332e143">Tier</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56332e146">Scorers</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56332e149">What it evaluates</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Tier" class="slds-cell-wrap" style="vertical-align:top;" headers="d56332e143 ">Default</td>

            <td data-label="Scorers" class="slds-cell-wrap" style="vertical-align:top;" headers="d56332e146 ">Response Scorer, Subagent Assertion, Action Assertion</td>

            <td data-label="What it evaluates" class="slds-cell-wrap" style="vertical-align:top;" headers="d56332e149 ">Whether the right subagent was selected, the right action fired, and the
              response was acceptable.</td>

          </tr>
          <tr class="">
            <td data-label="Tier" class="slds-cell-wrap" style="vertical-align:top;" headers="d56332e143 ">Quality</td>

            <td data-label="Scorers" class="slds-cell-wrap" style="vertical-align:top;" headers="d56332e146 ">Completeness, Coherence, Conciseness, Latency, Instruction Adherence</td>

            <td data-label="What it evaluates" class="slds-cell-wrap" style="vertical-align:top;" headers="d56332e149 ">How good the response was, not just whether it passed. These include coherence,
              completeness, conciseness, latency, and instruction adherence as distinct
              dimensions.</td>

          </tr>
          <tr class="">
            <td data-label="Tier" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d56332e143 ">Custom</td>

            <td data-label="Scorers" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d56332e146 d56332e149 ">Criteria your deployment requires that default scorers
              can't cover like brand voice, domain accuracy, tone, or use-case-specific
              compliance.</td>

          </tr>
          <tr class="">
            <td data-label="Scorers" class="slds-cell-wrap" style="vertical-align:top;" headers="d56332e146 ">User Defined Labels</td>

            <td data-label="What it evaluates" class="slds-cell-wrap" style="vertical-align:top;" headers="d56332e149 ">Returns a value from a list you define. Use for classification, enum-style
              outputs, or compliance labels like brand voice pass/fail, approved response
              categories, and similar.</td>

          </tr>
          <tr class="">
            <td data-label="Scorers" class="slds-cell-wrap" style="vertical-align:top;" headers="d56332e146 ">User Defined Open</td>

            <td data-label="What it evaluates" class="slds-cell-wrap" style="vertical-align:top;" headers="d56332e149 ">Returns unconstrained output, text, a number, a URL. Use when you need richer
              or exploratory results that a fixed list can't capture.</td>

          </tr>
          <tr class="">
            <td data-label="Tier" class="slds-cell-wrap" style="vertical-align:top;" headers="d56332e143 ">Prompt template</td>

            <td data-label="Scorers" class="slds-cell-wrap" style="vertical-align:top;" headers="d56332e146 ">Coherence, Conciseness, Completeness, Factuality, Instruction Following,
              Response Match</td>

            <td data-label="What it evaluates" class="slds-cell-wrap" style="vertical-align:top;" headers="d56332e149 ">Output quality for prompt template test runs including factuality, response
              matching, and the standard quality dimensions applied to template outputs.</td>

          </tr>
        </tbody>
      </table>

To set up and run tests in Testing Center, see [Set Up and Run Tests in Agentforce Studio (Beta)](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_setup_tests.htm&release=264.0.0&type=5 "Use Testing Center in Agentforce Studio (Beta) to test AI agents or prompt templates at scale. Test agents by simulating conversations across many scenarios at once. Or, test prompt templates by running batch evaluations across many inputs. Apply scorers to quickly evaluate responses and identify quality issues.").

#### See Also

- [_Trailhead_: Agentforce Testing Tools and Strategies](https://trailhead.salesforce.com/en/content/learn/modules/agentforce-testing-tools-and-strategies)
- [_Trailhead_: Agentforce Testing Center](https://trailhead.salesforce.com/en/content/learn/modules/agentforce-agent-testing)