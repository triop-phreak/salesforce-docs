---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b4e54d2c32e24993553b258589171e2355d6a4cd4cb8ec70d21e1d389c57d07
title: Flow Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_concepts_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_concepts_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ffae4f80b4d2e5ced1cb40e0aa75aa7b141393ee501967a6fa6e29c1494dd83
description: Manage Flow provides broad access for all flow types. For supported flow types, layered permissions provide more specific access based on the flow type, design, and action.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Permissions

Manage Flow provides broad access for all flow types. For supported flow types, layered permissions provide more specific access based on the flow type, design, and action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

## Choose the Permission Model by Flow Type

All flow types support **Manage Flow**, which provides broad and comprehensive access to all actions, components, and elements in the flow. Layered permissions provide more specific access, but only for the flow types that support them. See [Flow Types That Support Layered Permissions](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_permissions.htm&release=264.0.0&type=5). Before assigning permissions, identify the flow type shown in Flow Builder and confirm that it supports layered permissions.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_warning.png)

Warning **Assign Manage Flow with care.** Manage Flow grants comprehensive access across flow types and their elements, components, and actions. Users with this permission can create flows that run in system context, which can affect records and org processes beyond their usual access. Assign it only to trusted users who have the technical knowledge to build flows responsibly.

Flow Orchestration and Flow Approval Processes support only **Manage Flow**. They don't support layered permissions.

Layered permission support isn't limited to Marketing Cloud orgs. Some of the listed flow types are also available in Data 360 orgs without a Marketing Cloud edition. For product and edition availability, see [Flow Types](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_type.htm&release=264.0.0&type=5 "A flow's type determines which elements and resources you can add and how you can distribute the flow. For example, embed a screen flow on a page to gather information from visitors. Alternatively, distribute an autolaunched flow with a custom button that users select to run the flow in the background. Similarly, you can add a Custom Error element only in a record-triggered flow, whereas you can add a Choice resource type only in a screen flow.").

Record-triggered flows, screen flows, and **Autolaunched Flow (No Trigger)** don't support layered permissions. In orgs with Marketing Cloud or Data 360, **View Flows** provides read-only access to these shared flows from Lightning apps, but not from Setup. It doesn't provide create or edit access. For broad access to these flow types, use **Manage Flow**.

## Plan Layered Permissions Based on Flow Design

In Setup, open a permission set and select **App Permissions**. Flow permissions appear in the **Flow and Flow Orchestration** section. For current permission names and behavior, see [Flow Permission Names and Behavior](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_permissions.htm&release=264.0.0&type=5 "Salesforce Flow permissions control who can view, create, edit, activate, and run flows. Learn how Manage Flow, View Flows, and layered permissions apply to supported flow types, Flow Orchestration, and Flow Approval Processes.").

To create or edit a flow of a type that supports layered permissions, assign **Create or Edit Flows** (which requires **View Flows**) and the permission for that flow type. Also give the user access to every component configured in the Start element and every element and action in the flow. Two flows of the same type can require different permissions because their designs differ. Check access to the flow's data space or source object. Complete any required product setup.

## Flow Access Examples

Use the flow type to determine the permission model. The org type column shows where each example applies. For layered access, grant the general and type-specific permissions and check every Start element component, element, and action in the flow.

   
| Flow Type | Org Type | Review Flow Details | Access Needed |
| --- | --- | --- | --- |
| Any flow type | All orgs | Components, elements, and actions in the flow. | **Manage Flow** provides broad access across flow types. |
| Record-triggered, screen, or autolaunched | Marketing or Data 360 | Who the flow owner or admin shared the flow with. | **View Flows** provides read-only access to flows shared with the user from Lightning apps, but not from Setup. These flow types don't support layered create or edit permissions. Use **Manage Flow** for broad access. |
| Automation Event-Triggered | Marketing or Data 360 | Start event, elements, and actions | For layered access, assign **View Flows**, **Create or Edit Flows**, and **Create or Modify Automation Event-Triggered Flows**. Also grant access to the start event and every element and action in the flow. |
| Segment | Data 360 | Segment in the Start element, data space, elements, and actions | For layered access, assign **View Flows**, **Create or Edit Flows**, and **Create or Modify Segment Flows**. Grant access to the segment and data space, and to every element and action in the flow. |
| Activation-Triggered | Data 360 | Activation and other components in the Start element, elements, and actions | For layered access, assign **View Flows**, **Create or Edit Flows**, and **Create or Modify Activation-Triggered Flows**. Grant access to the activation and any other Start element component, and to every element and action in the flow. |

The table gives examples. Check the actual flow and org because the start event, segment, data space, source object, elements, and actions vary by design. For current Setup labels, see [Flow Permission Names and Behavior](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_permissions.htm&release=264.0.0&type=5 "Salesforce Flow permissions control who can view, create, edit, activate, and run flows. Learn how Manage Flow, View Flows, and layered permissions apply to supported flow types, Flow Orchestration, and Flow Approval Processes.").

## Troubleshoot Flow Access

- Identify the org type, the flow type shown in Flow Builder, and the exact action that fails. Actions include viewing, opening, editing, saving, activating, deleting, debugging, or running the flow.
- Confirm that the flow type appears in the supported-types list. For a shared record-triggered, screen, or **Autolaunched Flow (No Trigger)** in an org with Marketing Cloud or Data 360, check **View Flows** for read-only access from a Lightning app. This permission doesn't provide this access from Setup. For broad access, check **Manage Flow**.
- For layered access, check **View Flows**, **Create or Edit Flows**, and the permission for the specific flow type.
- Inspect the Start element and the whole flow. Check access to its event or segment, data space or source object, every element, and every action.
- Check sharing, product licenses, org setup, and any permission specific to the requested action. Seeing a flow in a list doesn’t confirm that the user has permission to view or edit the flow.

- **[Flow Permission Names and Behavior](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_permissions.htm&release=264.0.0&type=5)**  
    Salesforce Flow permissions control who can view, create, edit, activate, and run flows. Learn how Manage Flow, View Flows, and layered permissions apply to supported flow types, Flow Orchestration, and Flow Approval Processes.