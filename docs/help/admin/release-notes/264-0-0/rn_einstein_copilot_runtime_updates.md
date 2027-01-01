---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e1d9405d6c85318cf784f61c77fc5f9d962cc35c94d926e3d886b8b4fdb46be
title: Agentforce Runtime and Validation Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_einstein_copilot_runtime_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_copilot_runtime_updates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cf077e7457bde1e36d2cb9305b27adba8549b75576f085659c0d6842266e538
description: Keep your agents running as expected. Review changes to how Agentforce validates and runs agents, including added error and warning messages.
products:
  - Cross Cloud
release: "264"
---
# Agentforce Runtime and Validation Updates

Keep your agents running as expected. Review changes to how Agentforce validates and runs agents, including added error and warning messages.

Each entry describes the error or warning message that you can see and the update that your agent needs.

## November '26

Limit Response Format Inputs to 8 Nested Layers

An input in a response format can now nest at most 8 layers of `fields`. A deeper input fails with an error. See [Limit Response Format Inputs to 8 Nested Layers](https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_response_format_max_depth.htm&release=264.0.0&type=5 "A response format input that nests deeper than 8 layers now fails with the response-format-input-max-depth error. To fix the error, flatten the input to 8 or fewer layers.").

Define Actions Before You Run Them from a Subagent

A `run @actions.X` statement for an action that the subagent doesn’t define now fails with an error when you save the agent, instead of failing at runtime. See [Define Actions Before You Run Them from a Subagent](https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_run_target_validation.htm&release=264.0.0&type=5 "Define an action in a subagent before you run it. Previously, trying to run an undefined action compiled without an error but failed at run time. A run @actions.X statement for an undefined action now fails with the subagent-unknown-action error. A run on an @utils member fails with the run-utils-unsupported error.").

- **[Limit Response Format Inputs to 8 Nested Layers](https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_response_format_max_depth.htm&release=264.0.0&type=5)**  
    A response format input that nests deeper than 8 layers now fails with the `response-format-input-max-depth` error. To fix the error, flatten the input to 8 or fewer layers.
- **[Define Actions Before You Run Them from a Subagent](https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_run_target_validation.htm&release=264.0.0&type=5)**  
    Define an action in a subagent before you run it. Previously, trying to run an undefined action compiled without an error but failed at run time. A `run @actions.X` statement for an undefined action now fails with the `subagent-unknown-action` error. A `run` on an `@utils` member fails with the `run-utils-unsupported` error.