---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86a3882f6b8e264bfc9503c96e37db8f996579840b5915c3aec3a5c54577f06a
title: Classic UI and Adaptive UI in the Consumer Goods Cloud Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_classic_and_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_classic_and_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 709184b99df1c715cdf18ca88382f31b58aad9a93a5c781a1ccf4ee30652955b
description: The Consumer Goods Cloud mobile app framework supports two user interface experiences, managed dynamically at runtime via the Adaptive UI Activation Manager (UxManager), enabling you to run Classic UI and Adaptive UI screens side by side within the same user session. This dual-mapping capability allows for incremental modernization without a full cutover.
products:
  - Consumer Goods
release: "264"
---
# Classic UI and Adaptive UI in the Consumer Goods Cloud Mobile App

The Consumer Goods Cloud mobile app framework supports two user interface experiences, managed dynamically at runtime via the Adaptive UI Activation Manager (UxManager), enabling you to run Classic UI and Adaptive UI screens side by side within the same user session. This dual-mapping capability allows for incremental modernization without a full cutover.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

## Architectural and Feature Comparison

  
| Feature / Dimension | Classic UI | Adaptive UI |
| --- | --- | --- |
| Contract Schema | `schemaVersion` below 2.0 | `schemaVersion="2.0"` (or `uxMode="lumina"` / `uxMode="compatibility"` on legacy contracts) |
| Layout and Sizing Engine | Static, fixed layouts using legacy font metrics and em-based sizing | Fluid, touch-first responsive grid optimized across phones and tablets |
| Primary Target | Existing custom contracts requiring strict backward compatibility | Modern field retail execution, high-density tablet views, and guided mobile workflows |
| Landing and Navigation | Standard Store Cockpit, static dashboards, legacy Welcome and UserWelcome | Modernized Home page, Customer 360 views, and multi-column card layouts with collapsible RowHeader sections |
| Workflow Guidance | Tab-based and linear procedural navigation | Step-by-step GuidedFlow execution with progress tracking |

## Data Model Support

Adaptive UI is decoupled from the underlying data layer:

- Whether your deployment uses the standard Salesforce Consumer Goods Cloud core objects or the managed package data architecture, Adaptive UI processes, contracts, and components operate seamlessly across both.
- You can run Classic UI and Adaptive UI screens side by side within the same application session using dual contract mappings (`UIDescription` and `UIDescriptionLumina`).