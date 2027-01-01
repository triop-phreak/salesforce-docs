---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69c692d8d4df40b2671ff54774f876be2c54f7ac043886ba85b3eb6809c466ed
title: Define Actions Before You Run Them from a Subagent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_run_target_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_run_target_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a145fc0e35e6691ede5aff51bc6764c9160d1d8ecb08d801ad139b65081c0ab1
description: Define an action in a subagent before you run it. Previously, trying to run an undefined action compiled without an error but failed at run time. A run @actions.X statement for an undefined action now fails with the subagent-unknown-action error. A run on an @utils member fails with the run-utils-unsupported error.
products:
  - Cross Cloud
release: "264"
---
# Define Actions Before You Run Them from a Subagent

Define an action in a subagent before you run it. Previously, trying to run an undefined action compiled without an error but failed at run time. A `run @actions.X` statement for an undefined action now fails with the `subagent-unknown-action` error. A `run` on an `@utils` member fails with the `run-utils-unsupported` error.

**Where:** This change applies to Agent Script validation in both lint and compile.

**When:** This change took effect the week of November 9, 2026.

**How:** To fix the error, do one of the following:

- Define the action in the subagent’s `actions` block.
- Move the action to the top-level `actions` block.
- Use one of these statements instead: `escalate`, `transition to @subagent.<name>`, `set @variables.<name> = <value>`, or `end_session`.