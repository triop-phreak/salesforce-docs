---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fa46ae4394983fb92f28f699733e2469e5b97118f39bd3bb3538602fb698900
title: Map Business Processes for an Agentforce Project
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_plan_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_plan_map.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1b45f67ccb89bcecf54b9387cee81396a44933a7cb06b63cb883403775d506f
description: When planning an AI agent, it’s important to define the work the agent will do. One way to define the work is to map the business processes related to your Agentforce use case.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Map Business Processes for an Agentforce Project

When planning an AI agent, it’s important to define the work the agent will do. One way to define the work is to map the business processes related to your Agentforce use case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

[Process mapping](https://trailhead.salesforce.com/content/learn/modules/process-mapping-for-business-analysts) is a visual representation of the steps in a business process from start to finish, typically using diagrams like flow charts or swimlanes. It helps define the work an AI agent will do by depicting the sequence of steps, start and end points, and required inputs and data.

As you outline the business processes you want to delegate to an agent, consider these questions.

- What goal is the user trying to accomplish?
- How might the user express their goal or intent? How would they phrase their questions or requests?
- What processes are involved in achieving the goal?
- When does each process begin and end? What steps need to be taken? In what order?
- What company policies, rules, and guidelines apply to the process? What guardrails are relevant to each step?
- At what points in the process are decisions made and how?
- What clarifying or follow-up questions might the agent need to ask?
- When would a user need to confirm something before a step proceeds?
- What data is required? What’s optional?
- What input do you need to collect from users? Does that input need to be in a specific format or syntax?
- What are the outcomes of each step or process? How is the output used? How is success measured?
- Are there situations when specific language should be used when communicating with users?
- What questions or paths of conversation should never be pursued?
- Under what conditions should the conversation be escalated to a live service rep?

Even if you don’t create formal diagrams for each of your business processes, it’s still important to think deeply about the work the agent will do so that you design the right solution.

#### See Also

- [_Video_: Agentforce: Mapping Jobs-to-be-Done](https://www.youtube.com/watch?v=kFiMYZQ-3Tw)