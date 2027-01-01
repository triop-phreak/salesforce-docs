---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ca480b0c63163592bf0d9336dae40037af2ea9919b5f7385dceff8c6611b8d1
title: Trigger an Evaluation of Orchestration Stage and Step Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_build_trigger_stage_step_conditon_evaluation.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_build_trigger_stage_step_conditon_evaluation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e3bffbb1c10996691c59411d5682f3b54bec4b314fe72d49b8720dfa10cf34e
description: Every time a step within the current stage completes, the orchestration evaluates the conditions for that stage and its steps. You can also publish an orchestration event from a flow to trigger an evaluation of orchestration stage and step conditions.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Trigger an Evaluation of Orchestration Stage and Step Conditions

Every time a step within the current stage completes, the orchestration evaluates the conditions for that stage and its steps. You can also publish an orchestration event from a flow to trigger an evaluation of orchestration stage and step conditions.

#### See Also

- [Publish an Orchestration Event](https://help.salesforce.com/s/articleView?id=platform.orchestrator_build_publish_floworchestrationevent.htm&release=264.0.0&type=5 "To allow an external system to make a paused orchestration evaluate its stage and step conditions, add a custom field to the affected object, configure a background step that calls the external system, and then use a record-triggered flow to publish an orchestration event.")