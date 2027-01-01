---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d646f1ac9a03e57415b71d2ce4a75beb372925c2cbea75da73a22f9e2b2dc54
title: Add an End Element to an Orchestration Path
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_build_logic_route_end.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_build_logic_route_end.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 161f26251fb607ef09f1cc6dfb29ffc602a6356fbcda4307f118585873cc1025
description: All elements in an orchestration are connected automatically or connected by Go To connectors that you add manually. To finish a path in your orchestration, add an End element.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Add an End Element to an Orchestration Path

All elements in an orchestration are connected automatically or connected by Go To connectors that you add manually. To finish a path in your orchestration, add an End element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

To add an End element, you must have at least one Decision element and two paths in your orchestration.

1. After the last element in the path where you want to add the End element, click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/orchestrator_fbuilder_circleplus.png).
2. Select **End**.

The path now ends execution when this element is reached.