---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf1e866253ce34d1e47006f7d1987b50d7bf4c8088030460051679d5f3cfcdc6
title: Verify That Agent Responses Render Across Components with Response Format Assertion in Testing Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_testing_center_response_format_assertion.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_testing_center_response_format_assertion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e4f583eedb2d544f5de9d098a2b44ced6d718199079dd822b20480e3c16b605
description: Catch rendering problems before customers do. Confirm that your AI agent returns the expected custom Lightning type for an action's output on a specific connection, in Testing Center.
products:
  - Cross Cloud
release: "264"
---
# Verify That Agent Responses Render Across Components with Response Format Assertion in Testing Center

Catch rendering problems before customers do. Confirm that your AI agent returns the expected custom Lightning type for an action's output on a specific connection, in Testing Center.

**Where:** This change applies to Testing Center in Agentforce Studio in Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions.

**When:** This feature is available on a rolling basis in Salesforce orgs upgraded to Winter '27 starting the week of November 30, 2026. Go to trust.salesforce.com for exact dates.

**How:** When you add scorers to a turn-level or conversation-level test in Testing Center, select **Response Format Assertion** from the available scorers.

![The Scorers step of the New Test Suite window with Response Format Assertion selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_agentforce_testing_response_format.png)

Testing Center validates whether your AI agent's action output renders to the expected custom Lightning type for a specific connection. Response Format Assertion is available only when you upload test cases via CSV file. In your CSV file, list the components you expect to render. After the test runs, the Response Format Assertion shows PASS or FAIL, and the Actual Response Formats shows the response formats that rendered.

#### See Also

- [_Salesforce Help_: Select Scorers](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_evaluations.htm&type=5&language=en_US)