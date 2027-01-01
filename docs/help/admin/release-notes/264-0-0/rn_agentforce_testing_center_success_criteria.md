---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc1d09eeefd9218a362692d8001915c61656d8ba3943be6843a0bff5643b1965
title: See How Your Agent Adapts to Each Conversation with Success Criteria in Testing Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_testing_center_success_criteria.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_testing_center_success_criteria.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c138d94406dee7796bec0e1bd960459d141210c07549ad33a7f7e38e116b1065
description: Set the expectations that matter for each test case, such as collecting a budget or asking a required follow-up question. Define or generate criteria for every case to understand how your agent adapts to what each conversation needs, and where it needs work. Instead of a single result for the whole conversation, you see the specific behaviors your AI agent meets or misses.
products:
  - Cross Cloud
release: "264"
---
# See How Your Agent Adapts to Each Conversation with Success Criteria in Testing Center

Set the expectations that matter for each test case, such as collecting a budget or asking a required follow-up question. Define or generate criteria for every case to understand how your agent adapts to what each conversation needs, and where it needs work. Instead of a single result for the whole conversation, you see the specific behaviors your AI agent meets or misses.

**Where:** This change applies to Testing Center in Agentforce Studio in Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions.

**When:** This feature is available on a rolling basis in Salesforce orgs upgraded to Winter '27 starting the week of November 9, 2026.

**How:** When you create a test suite in Testing Center in Agentforce Studio, in the Scorers step select **Success Criteria**. Define criteria for each test case in natural language, or generate them, and put each criterion on its own line.

![The Scorers step of the New Test Suite window with Success Criteria selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_agentforce_testing_success_criteria.png)

After the test suite runs, Testing Center reads the full transcript and grades each criterion on its own. In the test results, the **Success Criteria Evaluation** column and its side panel show which criteria pass and which fail. A test case passes only when every criterion passes.

![The Success Criteria Evaluation column in the test results and its side panel showing pass or fail for each criterion.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_agentforce_testing_success_criteria_results.png)

#### See Also

- [_Salesforce Help_: Select Scorers](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_evaluations.htm&type=5&language=en_US)