---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5aeed9be11ce88e60115be0abebd751fa2b1b949329ef9463f015eb76d8f34ec
title: Flow Element Connectors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_connectors.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_connectors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8e3def976e77edd4656bcdf100be88ab42d85c09643e73aeb5e3bfcf3e7c48a
description: A connector determines the path that a flow takes at run time.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Element Connectors

A connector determines the path that a flow takes at run time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

Default—Unlabeled (Free-Form)

![Example of an unlabeled connector](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_free_form_unlabeled_connector.png)

Identifies which element to run next.

Default—Unlabeled (Auto-Layout)

![Example of unlabeled connector](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_connector_default.png)

Identifies which element to run next.

Decision outcome label

![Example of an outcome connector](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_connector_decision_outcome.png)

Identifies which element to run when the criteria of a Decision element outcome are met.

Wait configuration label

![Example of event connector](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_connector_pause.png)

Identifies which element to run when an event that's defined in a Wait element occurs.

Fault

![Example of a fault connector](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_connector_fault_autolayout.png)

Identifies which element to run when the previous element results in an error. Click to collapse or expand the path following the fault connector.

Loop—For each item

![Example of a next-element connector](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_connector_for_each_autolayout.png)

Identifies the first element to run for each iteration of a Loop element.

Loop—After last item

![Example of end-of-loop connector](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_connector_after_last_autolayout.png)

Identifies which element to run after a Loop element finishes iterating through a collection.

Outgoing Go To—Destination element

![Example of an outgoing go to connector](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_connector_go_to_outgoing.png)

Identifies which element to go to and run next.

Incoming Go To—+x connections

![Example of an incoming go-to connector](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_connector_go_to_incoming.png)

Identifies how many incoming go-to connections an element has.

#### See Also

- [Flow Elements](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements.htm&release=264.0.0&type=5 "An element represents an action that the flow can run. Examples include reading or writing Salesforce data, displaying information and collecting data from flow users, running business logic, or manipulating data.")
- [Move and Connect Elements to Change a Flow Route](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_route_add.htm&release=264.0.0&type=5 "Identify which elements the flow runs and in what order by connecting the elements on your canvas together. To change the run order, move elements and add or remove connectors.")