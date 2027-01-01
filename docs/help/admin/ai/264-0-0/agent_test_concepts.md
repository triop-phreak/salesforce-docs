---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f55ac1bce96c4bfb1bc20530e7576822e7e6e971519aff7737460eb805cf369c
title: Agent Testing Concepts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_test_concepts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_test_concepts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f906868659956ddb000a77e32b2063639b3ac10db73765f47397fe16cb00594
description: "Every agent test is defined by the same factors, whether you're previewing a conversation or running a set of test cases. Some set the conditions your agent responds to: how much of a conversation the test covers, who plays the user, and how actions handle data. Others set how that response is judged: what a good result looks like and how it's scored. The topics in this section explain each factor."
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agent Testing Concepts

Every agent test is defined by the same factors, whether you're previewing a conversation or running a set of test cases. Some set the conditions your agent responds to: how much of a conversation the test covers, who plays the user, and how actions handle data. Others set how that response is judged: what a good result looks like and how it's scored. The topics in this section explain each factor.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

A test's conditions define the situation your agent responds to: a single turn or a full conversation, messages from you or from a simulated user with its own persona, the context your agent starts with, and whether actions run with live data from your org or with simulated data.

A test's evaluation criteria define how your agent's response is judged. Expected outcomes describe the result you're looking for, and scorers measure what your agent actually did against them, using an LLM as a judge when a simple match isn't enough.

- **[Test Conditions](https://help.salesforce.com/s/articleView?id=ai.agent_test_conditions.htm&release=264.0.0&type=5)**  
    The test conditions define your agent’s context. They set how much of a conversation the test covers, who plays the user and what they want, what your agent knows at the start, and whether your agent's actions run with live data or simulated data.