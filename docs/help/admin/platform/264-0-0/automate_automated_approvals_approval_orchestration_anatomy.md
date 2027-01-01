---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df5b4470d9cc589234bd5a372ede59aeb7b44bdece583ede5618425a478f925e
title: Anatomy of a Flow Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_approval_orchestration_anatomy.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_approval_orchestration_anatomy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85257cab67d0ac9ebe688be9a5f844fb7e9a926c94ffdb2373550547453d6ab1
description: Combine elements, connectors, and resources to build flow approval processes.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Anatomy of a Flow Approval Process

Combine elements, connectors, and resources to build flow approval processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

![Elements, connectors, and resources in aflow approval process, showing five numbered sections](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/automated_approvals/automated_approvals_building_blocks.png)

- Each element (1, 2) represents an action that the flow approval process can execute. Flow approval processes use Decision and Stage elements.
- Each connector (3) defines an available path that the flow approval process can take at run time.
- Each stage consists of one or more step resources (4) that can be executed at run time.
- Resources (5) like steps, text templates, and variables can be used to configure elements and resources. For example, use a text template as the subject of a custom approver email or use a variable as the value in a decision’s condition statement.