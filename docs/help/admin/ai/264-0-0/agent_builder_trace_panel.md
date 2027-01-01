---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0590e3d906ce262bcb4d98ad21098e5cfc0b01b0b25ba958dcb433f93aeb9ac3
title: Trace Panel in Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_builder_trace_panel.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_builder_trace_panel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 537deede2a9cf128c57fae8572290edfc06f238021cef3871b0af2be992a57f6
description: The Trace panel is the reasoning debugger built into the Preview and Live Test experience in Agentforce Builder. It shows how your agent made decisions, including selected subagents, which actions triggered, when topic transitions happened, and how variable values changed.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Trace Panel in Agentforce Builder

The Trace panel is the reasoning debugger built into the Preview and Live Test experience in Agentforce Builder. It shows how your agent made decisions, including selected subagents, which actions triggered, when topic transitions happened, and how variable values changed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

After you send a test message, the Interaction Summary shows each event in the agent's decision-making process as a visual timeline. Depending on the test case, the events include:

 
| Event | Description |
| --- | --- |
| Input: \[message\] | The message that started this turn |
| Reasoning: \[agent name\] | The agent's reasoning pass outlining what it decided to do next and why |
| Action: \[function label\] | An agent action that the agent triggered (flow, Apex, and so on) |
| Transition to Subagent: \[target agent\] | The agent handed off the conversation to a subagent within the same agent |
| Transition to Agent: \[developer name\] | The agent handed off the conversation to a separate related agent |
| Output Evaluation: \[category\] | Evaluation of the agent's response before it's returned to the user |
| MCP Tool Evaluation: \[agent name\] | An MCP tool call the agent evaluated |

Select any event in the Interaction Summary to open its detail view in the Trace tab. The Trace tab shows a breakdown of every millisecond of that event, with timing bars for each sub-operation. Drill into an individual span to see its full output data and exactly what the agent received and returned at that point.

The Variables subtab shows the state of every variable at each decision point in the session. Each event shows the value before it ran and the value after the event completed. For example, a boolean flipping from False to True after a condition check passes. Use the Variables subtab to:

- Verify that the correct data reached an agent action or prompt template
- Confirm that the correct variable updated after action completion
- Identify where in the session that a variable received an unexpected value

Set initial or override values in Context Variables before starting your test, then use variables during the session to track how those values evolve.

Within any Reasoning step, the Trace tab shows the exact prompt sent to the LLM. Use this information to understand:

- What context the agent had when it selected a subagent or decided to trigger an agent action
- If the prompt contained the variable values and instructions you expected
- Why the agent's reasoning led to an unexpected outcome

While reviewing a trace, ask the built-in [Agent Optimizer](https://help.salesforce.com/s/articleView?id=ai.agent_optimize_dev.htm&release=264.0.0&type=5 "Focus on what you want your agent to do, not how to configure or fix it. Agent Optimizer is a built-in coding agent that extends, refines, and troubleshoots your agents directly in Agentforce Builder, at no additional cost. Explore use cases and considerations for working with Optimizer.") questions about what you're seeing. For example, "Explain the prompt generated in this reasoning step" or "How can I fix the agent to handle this case?"

Review any suggested fixes carefully before applying them. Suggestions sometimes reference agent actions or flows that don't exist in your org, so verify before making changes.

Here are a few of the more common debugging issues and steps for how to resolve them.

 
| Event | Resolution |
| --- | --- |
| An agent action didn't trigger | Open the Reasoning step immediately before the expected action. Review the generated prompt to see whether the agent had the context needed to call the action. Then check whether a FunctionStep (Action) appears after the Reasoning step. If it doesn't, the agent decided not to trigger the action based on its available context. |
| An unexpected subagent transition happened | Find the TransitionStep in the Interaction Summary. Expand the Reasoning step before it to see what context led the agent to transition. Confirm whether the Agent Router's configuration matches the intent your test message expressed. |
| Output didn't match expectations | Check the OutputEvaluationStep at the end of the sequence. Then work backward through the Reasoning steps and the Variables subtab to identify where the agent's decision diverged from what you expected. |

#### See Also

- [Test Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_parent_test.htm&release=264.0.0&type=5 "Testing begins with single-session testing in Agentforce Builder, where you can manually validate agent behavior and troubleshoot issues in detail. When the agent performs reliably in individual scenarios, testing can scale by using batch tests in Agentforce Testing Center. Batch testing provides a broader view of performance across diverse scenarios, helping identify patterns, edge cases, and gaps that didn’t surface during manual testing. Together, these approaches make sure that the agent is well-tested, consistent, and ready for real-world use.")
- [Agentforce Builder Testing](https://help.salesforce.com/s/articleView?id=ai.agent_preview_and_test.htm&release=264.0.0&type=5 "Manual testing, like you do in Agentforce Builder, is the starting point for validating your agent’s performance. It offers a detailed, step-by-step evaluation of your agent's interactions and utterances and is especially effective for confirming configurations and exploring how the agent responds to different inputs. Throughout the agent lifecycle, plan to revisit manual testing in Agentforce Builder, especially after making changes to your agent.")
- [Test Your Agent in Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_test_in_builder.htm&release=264.0.0&type=5 "Manually testing your agent in Agentforce Builder provides a detailed, step-by-step trace of your agent's interactions and processes. Use the Preview panel to chat with your agent, then review subagent selection, action execution, and reasoning on the Interaction Summary panel. For more details about any step, converse with the Agentforce Assistant.")