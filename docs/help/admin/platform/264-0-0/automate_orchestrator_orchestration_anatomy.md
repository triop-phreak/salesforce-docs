---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9f58b1be18e989981d39ee0fe82d840443978408a39c9e339f51dbf1036f183
title: Anatomy of an Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_orchestrator_orchestration_anatomy.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_orchestration_anatomy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dd43a4e3763d48166fd113a4fc9b688d1c26451fc008825e58198419cf6b3d9
description: Combine elements, connectors, and resources to build orchestrations.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Anatomy of an Orchestration

Combine elements, connectors, and resources to build orchestrations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

![Elements, connectors, and resources in an orchestration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/orchestrator_building_blocks.png)

- Each element (1) represents an action that the flow can execute. Orchestrations use Stage and Decision elements.
- Each connector (2) defines an available path that the orchestration can take at run time.
- Each stage consists of one or more steps (3).
- Each resource (4) represents a value that you can reference through a stage, step, or decision.