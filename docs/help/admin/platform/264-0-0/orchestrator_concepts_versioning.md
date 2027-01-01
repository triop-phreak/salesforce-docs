---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed576f64e7e1406dfc3ca2a96a3874c6e0a09b3b0f8ccf0af07c0f6368c6e962
title: Orchestration Versioning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_concepts_versioning.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_concepts_versioning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3aa598c6edcd129fc649451e99e86b44750577585c28b775fff43cbedec8a29c
description: "Flow Orchestration has two levels of versioning: the version of the orchestration and the version of a flow called by an orchestration."
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Orchestration Versioning

Flow Orchestration has two levels of versioning: the version of the orchestration and the version of a flow called by an orchestration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

## Orchestration Definition Versioning

An orchestration definition can have 1 active version at a time. The orchestration definition version used by an orchestration run is the version that’s active at the time the run starts.

- If you activate a new version of an orchestration’s definition after an orchestration run based on that definition starts, the orchestration run continues to run the definition version that it started in.
- Only orchestration runs that start after the new version was activated use the new active version.

## Flow Definition Versioning

Interactive and background steps call flows. A step uses the definition version of the flow that’s active when the step starts.

- If you activate a new definition version of a referenced flow after the associated step is created, the previous active version of the flow runs.
- If you activate a new definition version of a referenced flow after the orchestration run starts but before the associated step run is created, the new version of the flow runs.