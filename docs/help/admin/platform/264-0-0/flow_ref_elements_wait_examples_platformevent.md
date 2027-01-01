---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9e3d5244e164b7c3c684d93d03a85c8ffde1ebc80150fa10cdb8e76eb5b16b0
title: Create Tasks After Waiting for a Platform Event Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_wait_examples_platformevent.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_examples_platformevent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e50b907cd991ff676c5e5f1693fa473491e627fa45f106c678e1948236191fb9
description: Create a flow that automates your supply ordering by pausing your flow until a platform event confirms shipment, then create a follow-up installation task for the next day.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create Tasks After Waiting for a Platform Event Example

Create a flow that automates your supply ordering by pausing your flow until a platform event confirms shipment, then create a follow-up installation task for the next day.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

The vendor that you buy supplies from has a platform event for you to subscribe to. The platform event, called Vendor Response, includes the order number, order status, and expected delivery date.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note This flow is part of a larger example. It gets launched by a process that starts when a Printer Status platform event message is received. For details about the process, see [Sample Process: Printer Management](https://help.salesforce.com/s/articleView?id=platform.process_example_event.htm&language=en_US).

The Order Printer Supplies flow starts when the Printer Management process launches it. The process populates the following variables in the flow.

- **{!assetId}**—The asset's ID
- **{!assetOwner}**—The asset's owner
- **{!inkManufacturer}**—The manufacturer of the printer's ink
- **{!inkNeeded}**—Whether the printer needs more ink
- **{!inkType}**—Specific type of ink that the printer uses
- **{!paperNeeded}**—Whether the printer needs more paper
- **{!paperSize}**—Paper size that the printer uses
- **{!serialNumber}**—The asset's serial number

First, the flow determines whether to order ink or paper. Based on the decision, it submits an order of ink or paper with the vendor by using an Apex action. Then it pauses until the vendor sends a platform event message that says the order has been shipped. When Salesforce receives the specified event message, the flow resumes and creates a task for the asset's owner to install the new supplies.

![The entire flow created in this example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_event_full.png)

## Decision Element

The decision includes two outcomes: Ink and Paper. The Ink outcome is true if the variable **{!inkNeeded}** is true. The Paper outcome is true if the variable **{!paperNeeded}** is true.

![This Decision element determines whether ink needs to be ordered](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_event_outcomeink.png)

![This Decision element determines whether paper needs to be ordered](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_event_outcomepaper.png)

## Apex Action Elements

The flow includes two Apex actions that submit a supply order with a vendor but provide different information to it based on whether the flow ran the Ink outcome or Paper outcome. All the variables used for input values (like **{!serialNumber}** and **{!paperSize}**) are set when a process launches the flow.

The first Apex action provides information about which ink to order.

![The Apex class's inputs determine what supplies are ordered and for which printer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_event_apexink.png)

The second Apex action provides information about which paper to order.

![The Apex class's inputs determine what supplies are ordered and for what printer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_event_apexpaper.png)

In both Apex actions, the action returns an order number. The flow stores that value in the **{!orderNumber}** variable to reference in the Wait element.

![The Apex class's output variables, passed into a flow variable to be referenced later.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_event_apexoutput.png)

## Wait Element

After the Apex action submits the supply order, the flow waits for confirmation that the order has been shipped. That confirmation is received through the Vendor Response platform event.

The flow pauses until Salesforce receives a Vendor Request event message with specific values. The order number must be the same as the order number that the Apex action provided. And the order status must be Shipped.

![The event conditions subscribe the flow to a Vendor Response event only if it has a specific order number and order status.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_event_waitinput.png)

When the correct event message is received and the flow resumes, the flow stores the event message's data in a record variable. That way, you can reference the expected delivery date to calculate when the supplies are scheduled to be installed.

![Passing the event data to a Vendor Response record variable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_event_waitoutput.png)

## Create Records Element

When the flow resumes, it creates a task for the asset owner to install the new supplies.

![Setting the task's fields with variables and flow resources.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_event_taska.png)

For the task's field values, the flow uses these resources.

- **{!installDate}**—A formula that calculates the day after the event's expected delivery date.
- **{!taskDescription}**—A text template that gives more details about the installation.
- **{!assetOwner}**—Provided by the process that launches the flow
- **{!assetId}**—Provided by the process that launches the flow

![Setting the task's fields with variables and flow resources.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_event_task.png)