---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c3561d20c71cfde00a063565660e33daa28d790144793a5a7a0999eb1b60730
title: Agent Script Common Patterns
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-script/patterns/ascript-patterns.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-patterns.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c939a0d110888cb0e7f429fc3b8b1fcfdb3b178676ce2041298e376cec98dc44
products:
  - Agentforce
---
# Agent Script Common Patterns

This section provides common patterns for building agents with Agent Script. Each pattern focuses on a specific technique you can use to make your agents more reliable and effective.

## About Script and Canvas View

These patterns are written in Agent Script as it appears in Script view, so you can easily reuse them in your own agent by copying and pasting. However, the patterns apply in Canvas view, as well.

![Script and Canvas views](https://developer.salesforce.com/media/agent-script/agent-script-patterns-example.png)

## Available Patterns

| Pattern                                                                                              | Description                                                                                                                                                |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Action Chaining & Sequencing](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-patterns-action-chaining.md)                                  | Run multiple actions in a guaranteed sequence                                                                                                              |
| [Agent Router](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-patterns-topic-selector.md)                                                   | Set up effective subagent routing in the start_agent block                                                                                                 |
| [Conditionals](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-patterns-conditionals.md)                                                     | Use if/else logic to control instructions, actions, and transitions                                                                                        |
| [Context Engineering](https://help.salesforce.com/s/articleView?id=ai.agent_context_engineering.htm) | Apply context engineering strategies with your Agentforce agents                                                                                           |
| [Fetch Data](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-patterns-fetch-data.md)                                                         | Run actions to retrieve data before the LLM begins reasoning                                                                                               |
| [Control Response Formats by Connection](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-patterns-render-rules.md)                           | Fix the response format an action uses on each connection                                                                                                  |
| [Filtering with Available When](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-patterns-filtering.md)                                       | Control when subagents and actions are visible to the reasoning engine                                                                                     |
| [Required Subagent Workflow](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-patterns-required-flow.md)                                      | Guarantee users pass through required steps before proceeding                                                                                              |
| [Resource References](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-patterns-resource-references.md)                                       | Reference variables and actions directly in reasoning instructions                                                                                         |
| [System Overrides](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-patterns-system-overrides.md)                                             | Override global system instructions to change behavior per subagent                                                                                        |
| [Transitions](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-patterns-transitions.md)                                                       | Move execution between subagents with `@utils.transition to`                                                                                               |
| [Variables](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-patterns-variables.md)                                                           | Store and use state effectively across subagents                                                                                                           |
| [Variables (List)](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-patterns-var-list.md)                                                     | Store variables in a list, also called a collection. Use a variable from your list just like a custom variable. Use an index to iterate through your list. |

## General Guidance

When building agents with Agent Script, keep these principles in mind:

- **Start with simple reasoning instructions.** Start with the fewest instructions necessary for an agent to perform as expected. Add instructions as needed as you preview user conversations for different use cases, and then test for regressions between each change.
- **Use good names and descriptions.** Clear names for subagents, actions, and variables help your agent make better decisions.
  - Good names and descriptions are specific, distinct, and clearly related to the agent's task.
  - Review names and descriptions for other subagents, actions, and variables in your agent to ensure that the names and descriptions are distinct and don't overlap.
  - Use plain language that end users are likely to use and understand, not technical terms. This makes it easier for the agent to match a user's question or request to a relevant subagent, action, or variable.
  - Use language consistently throughout. When language is ambiguous, an agent can apply instructions inconsistently or incorrectly. For example, instead of naming an action “Get Client Info” and naming another action "Verify Customer," use the term “customer” in both.
- **Add determinism strategically**. Balance natural language instruction with deterministic logic expressions to get the most out of your agent's capabilities. Add logic for business workflows to increase predictable behavior.
- **Reference resources directly in reasoning instructions**. "@ mention" references to subagents, actions, and variables to give the LLM explicit guidance. References to resources increase the likelihood that your agent will use the resource as intended.

## Resources

- [An Agentforce Guide to Context Engineering](https://help.salesforce.com/s/articleView?id=ai.agent_context_engineering.htm)
- [Agent Script Examples](https://developer.salesforce.com/docs/ai/agentforce/ascript-examples.md)
- [Agent Script Reference](https://developer.salesforce.com/docs/ai/agentforce/reference/ascript-reference.md)
- _Trailhead_: [Agent Script Basics](https://trailhead.salesforce.com/content/learn/modules/agent-script-basics)
