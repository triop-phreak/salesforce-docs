---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01cbd70b4a90c16ac4e70173c3b851e0d3c8777ce2df08cd19215325fbd439f7
title: Test Multi-Agent Orchestration Conversations Before You Deploy in Testing Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_testing_multi_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_testing_multi_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e971d3589ae023682d6f0b5eaedd29d6ffcec7df17193286969c95aa9e6322df
description: Run conversation-level tests against agents that use multi-agent orchestration. Select the orchestrator agent, add the Agent Handoff scorer, and upload your test cases in a CSV file. Testing Center evaluates the full conversation.
products:
  - Cross Cloud
release: "264"
---
# Test Multi-Agent Orchestration Conversations Before You Deploy in Testing Center

Run conversation-level tests against agents that use multi-agent orchestration. Select the orchestrator agent, add the Agent Handoff scorer, and upload your test cases in a CSV file. Testing Center evaluates the full conversation.

**Where:** This change applies to Testing Center in Agentforce Studio in Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions.

**When:** This feature is available on a rolling basis in Salesforce orgs upgraded to Winter '27 starting the week of December 7, 2026. Go to trust.salesforce.com for exact dates.

**How:** When you create a conversation-level test, select the orchestrator agent. Then, in the Data step, upload your test cases in a CSV file. Test case generation isn't available for multi-agent testing.

When you add scorers, select **Agent Handoff**.

![The Scorers step of the New Test Suite window with Agent Handoff selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_agentforce_testing_handoff.png)

The **Subagents Assertion** and **Actions Assertion** scorers apply only to the orchestrator agent, not to its connected subagents. To run assertions on a connected subagent, create a separate test suite that targets that subagent.

#### See Also

- [_Salesforce Help_: Select Scorers](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_evaluations.htm&type=5&language=en_US)