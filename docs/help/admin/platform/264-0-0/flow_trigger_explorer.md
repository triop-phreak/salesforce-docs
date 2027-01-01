---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b3b5fa9b6889e719ff9337644173bedc1edf75e5b67a45a2b34f9b4b22fe547
title: Manage Record-Triggered Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_trigger_explorer.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_trigger_explorer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bb4364e35d128350a50d1487105fb57af6a72313f8fe38132730c9559baa956
description: See, manage, reorder, and filter your record-triggered flows with Flow Trigger Explorer. Flow Trigger Explorer shows all the flows that are associated with a specified object and that run when a record is created, updated, or deleted. You can navigate between a flow in Flow Builder and other flows that run under the same circumstances.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Manage Record-Triggered Flows

See, manage, reorder, and filter your record-triggered flows with Flow Trigger Explorer. Flow Trigger Explorer shows all the flows that are associated with a specified object and that run when a record is created, updated, or deleted. You can navigate between a flow in Flow Builder and other flows that run under the same circumstances.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Trigger Explorer, select an object (1) and a trigger (2) to see flows that run when a record for that object is created, updated, or deleted. View all the before-save (3) and after-save flows (4) that run for the same object and trigger. Check the asynchronous paths (5) that are associated with the flows that run for the same object and trigger. To open the flow in Flow Builder in a new tab, click the flow label (6). In the dropdown list, select Flow Details and Versions (7) to see details and activate or deactivate versions of the flow. To open the filter panel, click the filter icon (8). You can filter by status, package state, or process type.

![Flow trigger explorer home screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_trigger_explorer_home.png)

To change the run order, click **Edit Order** (9) and drag the flows to the order you want. Reordering changes the flow’s Trigger Order value. The Trigger Order value determines the flow run sequence for an object’s flows with the same trigger type. You can see when a Standard flow runs in relation to your other record-triggered flows, but you can’t reorder it. To create a flow with the same object and record trigger type, click **New Flow** (10).

![Flow trigger explorer Edit Order and New Flow buttons highlighted on the home screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_trigger_explorer_details.png)

## Limitations

You can see when a Standard flow runs in relation to your other record-triggered flows, but you can’t reorder it.

Record-triggered flows created with a flow template don’t appear in Flow Trigger Explorer.

#### See Also

- [Define the Run Order of Record-Triggered Flows for an Object](https://help.salesforce.com/s/articleView?id=platform.flow_task_trigger_run_order.htm&release=264.0.0&type=5 "Specify a trigger order value to determine the run order of before-save or after-save flows for the same object.")