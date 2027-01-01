---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebf4e718407ba14263df3a839056542ad581d2181687e02f6a7a25996bd4d4c1
title: Flow and Process Run-Time Changes in API Version 68.0
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_versioned_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_versioned_updates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e883f4e861e162f1050efce0b39cf0b93ec7a28689d2c00a9e315625ea3eecb5
description: These updates affect only flows and processes that are configured to run on API version 68.0 or later.
products:
  - Cross Cloud
release: "264"
---
# Flow and Process Run-Time Changes in API Version 68.0

These updates affect only flows and processes that are configured to run on API version 68.0 or later.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Performance, Unlimited, and Developer editions.

**How:** With versioned updates you can test and adopt run-time behavior changes for individual flows and processes at your convenience. To change the run-time API version of a flow, open it in Flow Builder and edit the flow version properties. To change the run-time API version of a process, open it in Process Builder and edit its properties.

Enforce User Permissions No Matter How a Flow Runs

A new run context option in Flow Builder guarantees that your flow always runs with the running user's access level, regardless of what runs it. For more information, see [Enforce User Permissions No Matter How a Flow Runs](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_user_context_264.htm&release=264.0.0&type=5 "A new run context option in Flow Builder guarantees that your flow always runs with the running user's access level, regardless of what runs it. The User Context–Enforces User Permissions option is available for screen flows and autolaunched flows.").

Evaluate Conditional Visibility Rules with Reactive Formulas

Reactive formulas evaluate correctly in flow screen conditional visibility rules, so you can build more responsive screen experiences. For more information, see [Evaluate Conditional Visibility Rules with Reactive Formulas](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_screen_reactive_formulas_visibility_264.htm&release=264.0.0&type=5 "Reference reactive formulas directly in conditional visibility rules for flow screens. Reactive formulas evaluate correctly in flow screen conditional visibility rules, so you can build more responsive screen experiences. Previously, conditional visibility didn't support referencing formulas that included components on the same screen.").