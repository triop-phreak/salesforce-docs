---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35a909da6b796e605ab7905b72614ccf3fe7857ee60468c00f0a802d6d610940
title: Regression Test Your Agent Across Versions in Agentforce Testing Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_agentforce_testing_center_agent_level_test_suites.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_testing_center_agent_level_test_suites.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 248a4e5dfa6ca228b1a7f5102e91fbbebc6e8306781823b54e86b2775c98a11a
description: Run the same test suite against different agent versions without re-creating your tests. See which changes improve performance and which introduce regressions, with version-aware test run history that lets you trace results back to specific updates.
products:
  - Cross Cloud
release: "262"
---
# Regression Test Your Agent Across Versions in Agentforce Testing Center

Run the same test suite against different agent versions without re-creating your tests. See which changes improve performance and which introduce regressions, with version-aware test run history that lets you trace results back to specific updates.

**Where:** This feature is available in Lightning Experience in Enterprise and Unlimited editions with Agentforce.

**When:** This change is available starting the week of August 17, 2026.

**Why:** As you iterate on an agent, you need to know which version you're evaluating and catch regressions when you update. Agent-level test suites make testing version-aware so you can validate a specific version before promoting it and compare results across versions using test run history.

**How:** In Testing Center in Agentforce Studio, the test wizard now includes an **Agent Version** selector that defaults to the latest version of your agent.

![A new test suite with the agent version selector highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_agentforce_testing_version.png)

To run the same test suite against a different version, select a new version from the dropdown — no need to re-create the suite. Switching versions clears the current results in the test worksheet, but previous results remain available in test run history. The Run History includes the Agent Version so you can see which version each run tested.

#### See Also

- [_Salesforce Help_: Set Up and Run Tests in Agentforce Studio](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_setup_tests.htm&type=5&language=en_US)