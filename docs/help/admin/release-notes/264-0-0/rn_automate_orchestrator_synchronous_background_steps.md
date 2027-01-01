---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe3f541b2a388c0905bc9877b20e6b6c197aa89efd138310e1a4ab4ea4d2996c
title: Update Existing Orchestrations to Run Background Steps Synchronously When Actions Support It
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_orchestrator_synchronous_background_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_orchestrator_synchronous_background_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fdce46e34a1e77d42b515c2e93a935eb05f5b6d332d0e74ee3dcc7cfad3f208
description: Background steps that call synchronous actions now run synchronously, reducing end-to-end latency for your orchestration runs. Previously, any background step containing an Action element ran asynchronously, regardless of whether the action itself was synchronous. To take advantage of this change in existing orchestrations, update the orchestration's API version to 68.0 or later.
products:
  - Cross Cloud
release: "264"
---
# Update Existing Orchestrations to Run Background Steps Synchronously When Actions Support It

Background steps that call synchronous actions now run synchronously, reducing end-to-end latency for your orchestration runs. Previously, any background step containing an Action element ran asynchronously, regardless of whether the action itself was synchronous. To take advantage of this change in existing orchestrations, update the orchestration's API version to 68.0 or later.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, Einstein 1 Editions, Agentforce 1 Editions, and Developer editions.

**How:** To opt in, open the orchestration's version properties in Flow Builder and set API Version for Running the Orchestration to 68.0 or later. Orchestrations running an earlier API version keep the previous asynchronous behavior.

#### See Also

- [_Salesforce Help_: Flow Orchestration Background Steps](https://help.salesforce.com/s/articleView?id=platform.orchestrator_concepts_steps_background.htm&type=5&language=en_US)