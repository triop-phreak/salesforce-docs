---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cad686419b92aeda9e7afb9dd01aaa6e82091be79a0b46c909df66a0be050e66
title: Set Context Variable Values When You Generate Tests in Testing Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_testing_center_context_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_testing_center_context_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2540bb2dece88391e207967c085067422fde3053ffa204a53fafa46502224258
description: Set context variables to make sure your agent has the data it needs to complete each test. Or see how your agent responds to specific context variables. When you enter context variable values during setup, Testing Center fills them in across your generated test cases. Edit them from your test suite or CSV file.
products:
  - Cross Cloud
release: "264"
---
# Set Context Variable Values When You Generate Tests in Testing Center

Set context variables to make sure your agent has the data it needs to complete each test. Or see how your agent responds to specific context variables. When you enter context variable values during setup, Testing Center fills them in across your generated test cases. Edit them from your test suite or CSV file.

**Where:** This change applies to Testing Center in Agentforce Studio in Lightning Experience in Enterprise, Performance, and Unlimited editions with the Einstein for Sales, Einstein for Service, or Einstein Platform add-on. Einstein generative AI is available in Lightning Experience.

**When:** This feature is available on a rolling basis in Salesforce orgs upgraded to Winter ’27 starting the week of October 26, 2026. Go to [trust.salesforce.com](http://trust.salesforce.com) for exact dates.

**How:** When you generate test cases, search for the context variables you want to use and enter a value for each one. Testing Center applies each value to every generated test case.

![The New Test Suite interface for setting context variables, showing checkboxes and input fields for Contact Id, End User Id, End User Language, Routable Id, Channel Type, emailCaseId, and endUserEmail.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_agent_testing_center_context_variables.png)

Before you run the tests, you can edit the values for individual test cases in the grid. To target a specific scenario, such as how your agent handles a particular product area in a particular region, set variables that target it.

#### See Also

- [_Salesforce Help_: Define Test Conditions](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_test_conditions.htm&type=5&language=en_US)