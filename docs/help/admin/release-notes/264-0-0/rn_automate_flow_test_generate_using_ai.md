---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91a8ca8925f12bce56a771700474fb0c5209f96df443185d539699db5c0c5063
title: Generate Flow Test Scenarios with Agentforce for Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_test_generate_using_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_test_generate_using_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0f015751bc30be3915cd0c9426aa8d0196d267119f763b650d2445ab313138c
description: Skip the manual setup and let Agentforce for Flow Headless draft your test scenarios from a terminal, without opening Flow Builder. Use Agentforce for Flow Headless to create test scenarios for record-triggered, autolaunched, and Data Cloud-triggered flows without leaving your terminal environment. Through your connected terminal, you can generate comprehensive test scenarios for your flow, including success, fault, and edge-case paths.
products:
  - Cross Cloud
release: "264"
---
# Generate Flow Test Scenarios with Agentforce for Flow

Skip the manual setup and let Agentforce for Flow Headless draft your test scenarios from a terminal, without opening Flow Builder. Use Agentforce for Flow Headless to create test scenarios for record-triggered, autolaunched, and Data Cloud-triggered flows without leaving your terminal environment. Through your connected terminal, you can generate comprehensive test scenarios for your flow, including success, fault, and edge-case paths.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Performance, Unlimited, and Developer editions.

**Who:** To use Agentforce for Flow Headless in Agentforce Vibes, you need the Agentforce Platform Developer and Admin permission set license (PSL) and the Agentforce Developer and Admin Tools permission set assigned to your user.

**Why:** Creating comprehensive test scenarios for complex flows manually is time-intensive and error-prone. Agentforce for Flow Headless automatically analyzes your flow's structure, decision outcomes, and required fields to draft comprehensive test scenarios. By letting Agentforce for Flow Headless generate your test scenarios, you can:

- Ensure comprehensive coverage across success, fault, and edge-case paths.
- Reduce manual effort and potential logic gaps with pre-populated field values and precise assertions.
- Scale your testing strategy by integrating AI-generated test scenarios directly into your CI/CD pipelines.
- Create isolated data without Apex so your test scenarios run independently of org data.

**How:** Before you begin, connect your AI terminal to your Salesforce org. Navigate to the flow you want to test, and then enter this prompt:

`create flow tests`

Agentforce for Flow Headless analyzes your flow definition and logic branches to return a structured list of proposed test scenarios in your console. After you approve the proposed scenarios, Agentforce for Flow Headless builds the test scenarios, adds them to your flow, checks that they are valid, and runs them.

The terminal provides a URL to open the test scenarios in Flow Builder for review.

If you have Test Mode enabled in Process Automation Settings, you can also enter this prompt:

`use isolated data for my flow tests`

Agentforce for Flow Headless creates a set of isolated test data, separate from your org data, for your test scenarios to use when running. You can preview this data in the Test Scenario panel for each test scenario.

#### See Also

- [_Agentforce Vibes Developer Guide_: Get Started with Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html)
- [Test Flows in a Dedicated Test Mode (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_test_mode.htm&release=264.0.0&type=5 "Switch between building your flow and testing it in one place, and reuse saved test scenarios so you don't reenter inputs every time. Use Test Mode in Flow Builder to debug and save test scenarios in autolaunched and record-triggered flows.")