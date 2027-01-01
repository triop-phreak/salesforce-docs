---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea2c2b94b8a50d53d5b57a68cab2f252f787dfe715daa868a565f7c7c79e65e7
title: Model Properties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_visualize_model_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_visualize_model_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1df64dd62eb4d4be90d1f9de8dfdb2d3f1e45fa879838f978e5ef10c5da6b79d
description: Capture structured metadata and governance information about your process models in Apromore. Properties store details such as an account manager's name, a compliance status, or an approval amount, so that you can manage and govern your processes consistently.
products:
  - Data 360
release: "264"
---
# Model Properties

Capture structured metadata and governance information about your process models in Apromore. Properties store details such as an account manager's name, a compliance status, or an approval amount, so that you can manage and govern your processes consistently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

A property captures precise information about a Business Process Model and Notation (BPMN) model, its elements, or an associated Process discoverer view. Properties store structured metadata and governance information so that you can document, manage, and govern your processes. For example, a property can record an account manager's name, a compliance status, or an audit requirement for regulatory adherence.

You create and manage properties in the Properties Manager. To open it, from Portal, go to Settings, and then select **Manage properties**. After you create a property, you assign values to it in the BPMN Editor, on the **Properties** panel. To create, edit, and delete properties, you need the Manage properties permission.

## Property Scopes

Each property has one of three scopes, which define where you can apply it.

- **BPMN model**: Applies to the model as a whole.
- **BPMN element**: Applies to individual elements, such as tasks, gateways, and events.
- **Process view**: Applies to saved Process discoverer views on the Inventory page.

## Property Categories

Each property belongs to one of two categories.

- **Metadata**: Properties that describe the attributes of the process.
- **Governance**: Properties that involve rules and policies for compliance, control, and management purposes.

## Property Types

Apromore supports seven property types.

- **Text**: Free text of up to 1,000 characters.
- **Number**: A numeric value, such as a maximum approval amount.
- **Predefined options**: A list of options that you define, from which the user selects one. To let users add their own options at runtime, enable **Allow user to add options**.
- **Checkbox**: A binary option that's either checked or unchecked.
- **User/Group**: A user or group name in your Apromore tenancy. To limit the selection, enable **Restrict to specific users or groups**.
- **Timestamp**: A date-time value that the user sets with a calendar and time selection.
- **List**: A list of values. You specify the list item type (text, number, checkbox, timestamp, or user/group), with optional restrictions.

## Default and Mandatory Properties

When you mark a property as a **Default property**, it appears for every artifact within its scope. You can't remove a default property from an individual model.

For a default model property, select **Mandatory for publication** to require a value for the property before any model in the organization is published.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_example.png)

Example

To document approval governance on a purchasing process, an administrator creates a **Number** property named Maximum Invoice Amount with the scope **BPMN element** and the category **Governance**. A modeler then opens the process model in the BPMN Editor, selects the Create Small Request for Quotation task, and assigns the property a value of 5,000. For a walkthrough, see [Manage Model Properties with Apromore Example](https://help.salesforce.com/s/articleView?id=data.pi_visualize_example_model_properties.htm&release=264.0.0&type=5 "Follow a scenario that creates a governance property, assigns it to a process model and to a model element, and then reviews and removes property values in Apromore.").