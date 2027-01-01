---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd7e45974575e0f9bd8755fa8c37e970f1e23a0faabb20d8a061ecacf5511d56
title: Flow Permission Names and Behavior
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e38cff90d01f5208e6d7366ed3563a105acc73e872bfaac323a8d9102336306
description: Salesforce Flow permissions control who can view, create, edit, activate, and run flows. Learn how Manage Flow, View Flows, and layered permissions apply to supported flow types, Flow Orchestration, and Flow Approval Processes.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Permission Names and Behavior

Salesforce Flow permissions control who can view, create, edit, activate, and run flows. Learn how Manage Flow, View Flows, and layered permissions apply to supported flow types, Flow Orchestration, and Flow Approval Processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

Flow access uses two permission models: **Manage Flow** grants broad access to all flow types, while layered permissions provide more specific access to supported flow types and their components.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_warning.png)

Warning **Assign Manage Flow with care.** Manage Flow grants comprehensive access across flow types and their elements, components, and actions. Users with this permission can create flows that run in system context, which can affect records and org processes beyond their usual access. Assign it only to trusted users who have the technical knowledge to build flows responsibly.

Flow Orchestration and Flow Approval Processes support only **Manage Flow** and don't support layered permissions.

For guidance on choosing and combining permissions, see [Flow Permissions](https://help.salesforce.com/s/articleView?id=platform.automate_flow_concepts_permissions.htm&release=264.0.0&type=5 "Manage Flow provides broad access for all flow types. For supported flow types, layered permissions provide more specific access based on the flow type, design, and action.").

## Flow Types That Support Layered Permissions

These customer-facing flow types support layered permissions:

- Action Cadence Autolaunched Flow
- Activation-Triggered Flow
- API Event Flow
- Automation Event-Triggered Flow
- Broadcast Flow
- Campaign Flow
- Form-Triggered Flow
- List Flow
- On-Demand Flow
- Record Query Flow
- Segment Flow

This list uses customer-facing flow type labels, not the underlying metadata process or trigger type names. Form-Triggered Flow has its own type-specific permission and is listed separately from Automation Event-Triggered Flow. A flow type's presence in the general Flow Types inventory doesn't by itself indicate that it supports layered permissions. Events and audience sources configured for a flow can add access requirements, but they don't change the customer-facing flow type. For descriptions of these types, see [Flow Types](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_type.htm&release=264.0.0&type=5 "A flow's type determines which elements and resources you can add and how you can distribute the flow. For example, embed a screen flow on a page to gather information from visitors. Alternatively, distribute an autolaunched flow with a custom button that users select to run the flow in the background. Similarly, you can add a Custom Error element only in a record-triggered flow, whereas you can add a Choice resource type only in a screen flow.").

## General and Lifecycle Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:22.22222222222222%">
          <col style="width:44.22222222222222%">
          <col style="width:33.55555555555556%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d145521e150">Permission Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d145521e153">Permission Details</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d145521e156">Supported Flow Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e150 "><strong class="uicontrol">Manage Flow</strong></td>

            <td data-label="Permission Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e153 ">
              <p>Gives broad access across all flow types and overrides the view, flow type,
                and component permissions used for layered access. It’s the only permission model
                for Flow Orchestration and Flow Approval Processes.</p>
              <p style="margin-bottom:0;">Assign Manage Flow with
                care and only to trusted users who have the technical knowledge to build flows
                responsibly.</p>
            </td>

            <td data-label="Supported Flow Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e156 ">All flow types</td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e150 "><strong class="uicontrol">View Flows</strong></td>

            <td data-label="Permission Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e153 ">
              <p style="margin-bottom:0;">Lets users open flows they own or that an admin or flow owner shares with them.
                In orgs with Marketing Cloud or Data 360, it also provides read-only access to
                shared record-triggered, screen, and autolaunched flows from the Flows tab in
                Lightning apps. It doesn't provide this access from Setup.</p>
            </td>

            <td data-label="Supported Flow Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e156 ">All flow types</td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e150 "><strong class="uicontrol">View All Non-Admin Flows</strong></td>

            <td data-label="Permission Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e153 ">
              <p style="margin-bottom:0;">For supported flow types, lets users open flows from the Flows tab of Lightning
                apps in Flow Builder in read-only mode.</p>
            </td>

            <td data-label="Supported Flow Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e156 ">Flow types that support layered permissions</td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e150 "><strong class="uicontrol">Create or Edit Flows</strong></td>

            <td data-label="Permission Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e153 ">
              <p style="margin-bottom:0;">Gives general access to create and edit supported flow types. It requires View
                Flows. Some supported flow types also require a type-specific permission.</p>
            </td>

            <td data-label="Supported Flow Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e156 ">Flow types that support layered permissions</td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e150 "><strong class="uicontrol">Activate or Deactivate Flows</strong></td>

            <td data-label="Permission Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e153 ">
              <p style="margin-bottom:0;">Grants activation and deactivation access for supported flow types.</p>
            </td>

            <td data-label="Supported Flow Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e156 ">Flow types that support layered permissions</td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e150 "><strong class="uicontrol">Delete Flows</strong></td>

            <td data-label="Permission Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e153 ">
              <p style="margin-bottom:0;">Users can delete flows they own. To delete other supported flows, they need
                Delete All Non-Admin Flows.</p>
            </td>

            <td data-label="Supported Flow Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e156 ">Flow types that support layered permissions</td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e150 "><strong class="uicontrol">Run Flows</strong></td>

            <td data-label="Permission Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e153 ">
              <p style="margin-bottom:0;">Grants access to run active flows and flows distributed with the Flow Lightning
                component in Experience Builder sites. It doesn't control running Marketing,
                Sales, and Data 360 flow types that use layered permissions.</p>
            </td>

            <td data-label="Supported Flow Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e156 ">Screen, record-triggered, autolaunched, and flow types that don't support
              layered permissions.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e150 "><strong class="uicontrol">Can Marketing User Debug Marketing Flows</strong></td>

            <td data-label="Permission Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e153 ">
              <p style="margin-bottom:0;">Lets users debug flows when the flow type and org support debugging. Manage Flow
                alone doesn't make Debug available for every flow type.</p>
            </td>

            <td data-label="Supported Flow Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e156 ">Flow types that support layered permissions</td>

          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e150 "><strong class="uicontrol">Enable System Mode Flow Activation</strong></td>

            <td data-label="Permission Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e153 ">
              <p style="margin-bottom:0;">Lets users activate system flows.</p>
            </td>

            <td data-label="Supported Flow Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e156 ">Screen, record-triggered, autolaunched, and flow types that don't support
              layered permissions.</td>

          </tr>
        </tbody>
      </table>

## Flow Type Permissions

These permissions are associated with specific flow types or audience sources. They don't replace general access, sharing, data access, or permissions for flow components.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:22.22222222222222%">
          <col style="width:44.44444444444444%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d145521e334">Permission Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d145521e337">Access the Permission Provides</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d145521e340">Supported Flow Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e334 "><strong class="uicontrol">Create or Modify Automation Event-Triggered Flows</strong></td>
            <td data-label="Access the Permission Provides" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e337 ">
              <p style="margin-bottom:0;">For users without Manage Flow, creating or editing an Automation Event-Triggered Flow requires
                this permission and Create or Edit Flows, which requires View Flows. Users also
                need the permission for the automation event configured in the Start element and
                the permissions for every element and action in the flow.</p>
            </td>
            <td data-label="Supported Flow Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e340 ">Automation Event-Triggered Flow</td>
          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e334 "><strong class="uicontrol">Create or Modify Flows with Data Graph Event Triggers</strong></td>
            <td data-label="Access the Permission Provides" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e337 ">
              <p style="margin-bottom:0;">For users without Manage Flow, creating or editing an Automation Event-Triggered Flow with a Data
                Graph event trigger requires this permission and Create or Edit Flows, which
                requires View Flows. Users also need access to the data space used by the event.
                Configure the event by selecting a data graph and the data model object (DMO) or
                calculated insight object (CIO) that triggers the flow. For details, see <a href="https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_event_custom_real_time_data_graph_event.htm&amp;release=264.0.0&amp;type=5" title="Run the automation event-triggered flow when a real-time data graph data model object (DMO) or calculated insight object (CIO) is changed and meets the specified conditions.">Real-Time Data Graph Record Change Automation Event</a>.</p>
            </td>
            <td data-label="Supported Flow Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e340 ">Automation Event-Triggered Flow</td>
          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e334 "><strong class="uicontrol">Create or Modify Form-Triggered Flows</strong></td>
            <td data-label="Access the Permission Provides" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e337 ">
              <p style="margin-bottom:0;">For users without Manage Flow, creating or editing a Form-Triggered Flow requires this permission
                and Create or Edit Flows, which requires View Flows. Users also need the
                <strong class="uicontrol">Form Submission</strong> permission listed in the Automation
                Events Permissions section to use the event.
              </p>
            </td>
            <td data-label="Supported Flow Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e340 ">Form-Triggered Flow</td>
          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e334 "><strong class="uicontrol">Create or Modify Flows with Individual Related Record Event Triggers</strong></td>
            <td data-label="Access the Permission Provides" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e337 ">
              <p style="margin-bottom:0;">For users without Manage Flow, creating or editing an Automation Event-Triggered Flow with an
                Individual Related Record event requires this permission and Create or Edit Flows,
                which requires View Flows. Without this permission, users can see the event in the
                Event Library, but they need the permission to create or edit a flow that uses the
                event.</p>
            </td>
            <td data-label="Supported Flow Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e340 ">Automation Event-Triggered Flow</td>
          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e334 "><strong class="uicontrol">Create or Modify Segment Flows</strong></td>
            <td data-label="Access the Permission Provides" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e337 ">
              <p style="margin-bottom:0;">For users without Manage Flow, creating or editing a Segment Flow requires this permission and Create or Edit Flows, which requires View Flows. Users also need access to the data space selected for the segment source.</p>
            </td>
            <td data-label="Supported Flow Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e340 ">Segment Flow</td>
          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e334 "><strong class="uicontrol">Create or Modify Activation-Triggered Flows</strong></td>
            <td data-label="Access the Permission Provides" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e337 ">
              <p style="margin-bottom:0;">For users without Manage Flow, creating or editing an Activation-Triggered Flow requires this permission and Create or Edit Flows, which requires View Flows.</p>
            </td>
            <td data-label="Supported Flow Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e340 ">Activation-Triggered Flow</td>
          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e334 "><strong class="uicontrol">Create or Modify On-Demand Flows</strong></td>
            <td data-label="Access the Permission Provides" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e337 ">
              <p style="margin-bottom:0;">For users without Manage Flow, creating or editing an On-Demand Flow requires this permission and Create or Edit Flows, which requires View Flows. This permission adds On-Demand Flow to the flow-creation menu.</p>
            </td>
            <td data-label="Supported Flow Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e340 ">On-Demand Flow</td>
          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e334 "><strong class="uicontrol">Create or Modify Campaign Member Flows</strong></td>
            <td data-label="Access the Permission Provides" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e337 ">
              <p style="margin-bottom:0;">For users without Manage Flow, creating or editing a Campaign Flow requires this permission and Create or Edit Flows, which requires View Flows. Users also need read access to the object configured as the Campaign audience source.</p>
            </td>
            <td data-label="Supported Flow Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e340 ">Campaign Flow</td>
          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e334 "><strong class="uicontrol">Create or Modify List Triggered Flows</strong></td>
            <td data-label="Access the Permission Provides" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e337 ">
              <p style="margin-bottom:0;">For users without Manage Flow, creating or editing a List Flow requires this permission and Create or Edit Flows, which requires View Flows. Users also need read access to the object configured as the List audience source.</p>
            </td>
            <td data-label="Supported Flow Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e340 ">List Flow</td>
          </tr>
          <tr class="">
            <td data-label="Permission Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e334 "><strong class="uicontrol">Create or Modify Record Query Flows</strong></td>
            <td data-label="Access the Permission Provides" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e337 ">
              <p style="margin-bottom:0;">For users without Manage Flow, creating or editing a Record Query Flow requires this permission and Create or Edit Flows, which requires View Flows. Users also need read access to the object configured as the Record Query audience source.</p>
            </td>
            <td data-label="Supported Flow Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d145521e340 ">Record Query Flow</td>
          </tr>
        </tbody>
      </table>

Each permission applies only to the flow type, event, or audience source listed in its row. Also assign the permission for the event configured in the Start element and the permissions for every element and action in the flow. For Segment Flows, grant access to the data space selected for the segment source. For Campaign, List, and Record Query Flows, grant read access to the object configured as the audience source. For flow type descriptions, see [Flow Types](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_type.htm&release=264.0.0&type=5 "A flow's type determines which elements and resources you can add and how you can distribute the flow. For example, embed a screen flow on a page to gather information from visitors. Alternatively, distribute an autolaunched flow with a custom button that users select to run the flow in the background. Similarly, you can add a Custom Error element only in a record-triggered flow, whereas you can add a Choice resource type only in a screen flow.").

## Flow Element Permissions

To edit a flow of a type that supports layered permissions, users need permission for every element in the flow. Because flow designs differ, two flows of the same type can require different element permissions.

 
| Permission Name | Access the Permission Provides |
| --- | --- |
| **Add Assignment Element to Flows** | Lets users add the Assignment element to flow types that support layered permissions. |
| **Add Collection Filter Element to Flows** | Lets users add the Collection Filter element to flow types that support layered permissions. |
| **Add Collection Sort Element to Flows** | Lets users add the Collection Sort element to flow types that support layered permissions. |
| **Add Create Records Element to Flows** | Lets users add the Create Records element to flow types that support layered permissions. |
| **Add Decision Element to Flows** | Lets users add Decision, Split by Date, and Split by Field Value to flow types that support layered permissions. |
| **Add Delete Records Element to Flows** | Lets users add the Delete Records element to flow types that support layered permissions. |
| **Add Get Records Element to Flows** | Lets users add the Get Records element to flow types that support layered permissions. |
| **Add Loop Element to Flows** | Lets users add the Loop element to flow types that support layered permissions. |
| **Add Path Experiment Element to Flows** | Lets users add Path Experiment and Personalize Paths to flow types that support layered permissions. |
| **Add Send to a Flow Element to Flows** | Lets users add the Send to a Flow element to flow types that support layered permissions. |
| **Add Subflow Element to Flows** | Lets users add the Subflow element to flow types that support layered permissions. |
| **Add Transform Element to Flows** | Lets users add the Transform element to flow types that support layered permissions. |
| **Add Update Records Element to Flows** | Lets users add the Update Records element to flow types that support layered permissions. |
| **Add Wait Element to Flows** | Lets users add Wait for Amount of Time, Wait Until Date, Wait for Conditions, and Wait Until Event to flow types that support layered permissions. |

## Automation Events Permissions

Assign the permission for the Automation Event configured in the flow's Start element. For example, the Real-Time Data Graph Record Change Automation Event can trigger an Automation Event-Triggered Flow; it isn't a separate customer-facing flow type. For Data Graph events, also give users access to the data space used by the event. Users who create or edit a flow also need the permission for its flow type and every element and action in the flow. Event visibility and use also depends on product setup and user permissions. Seeing an event in the Event Library doesn't confirm that a user can create, save, or run a flow that uses it. Two flows of the same type that use different events require different event permissions.

 
| Permission Name | Access the Permission Provides |
| --- | --- |
| **Abandoned Browse** | Use the Abandoned Browse automation event trigger in Automation Event-Triggered Flows. |
| **Abandoned Cart** | Use the Abandoned Cart automation event trigger in Automation Event-Triggered Flows. |
| **Abandoned Page** | Use the Abandoned Page automation event trigger in Automation Event-Triggered Flows. |
| **Abandoned Shopping Cart** | Use the Abandoned Shopping Cart automation event trigger in Automation Event-Triggered Flows. |
| **Back in Stock** | Use the Back in Stock automation event trigger in Automation Event-Triggered Flows. |
| **Birthday** | Use the Birthday automation event trigger in Automation Event-Triggered Flows. |
| **Custom Event** | Use the Custom Event automation event trigger in Automation Event-Triggered Flows. |
| **Email Bounce Engagement** | Use the Email Bounce Engagement automation event trigger in Automation Event-Triggered Flows. |
| **Email Channel Subscription** | Use the Email Channel Subscription automation event trigger in Automation Event-Triggered Flows. |
| **Email Click Engagement** | Use the Email Click Engagement automation event trigger in Automation Event-Triggered Flows. |
| **Email Open Engagement** | Use the Email Open Engagement automation event trigger in Automation Event-Triggered Flows. |
| **Email Response Engagement** | Use the Email Response Engagement automation event trigger in Automation Event-Triggered Flows. |
| **First Purchase Anniversary** | Use the First Purchase Anniversary automation event trigger in Automation Event-Triggered Flows. |
| **Form Submission** | Use the Form Submission automation event trigger in Automation Event-Triggered Flows. |
| **Journey Builder Contact Entered** | Use the Journey Builder Contact Entered automation event trigger in Automation Event-Triggered Flows. |
| **Journey Builder Contact Exited** | Use the Journey Builder Contact Exited automation event trigger in Automation Event-Triggered Flows. |
| **Journey Builder Contact Met Goal** | Use the Journey Builder Contact Met Goal automation event trigger in Automation Event-Triggered Flows. |
| **Low Inventory** | Use the Low Inventory automation event trigger in Automation Event-Triggered Flows. |
| **Managed Event Status Change** | Use the Managed Event Status Change automation event trigger in Automation Event-Triggered Flows. |
| **New Product in High Engagement Category** | Use the New Product in High Engagement Category automation event trigger in Automation Event-Triggered Flows. |
| **Order Return API** | Use the Order Return API automation event trigger in Automation Event-Triggered Flows. |
| **Order Shipment API** | Use the Order Shipment API automation event trigger in Automation Event-Triggered Flows. |
| **Order Status API** | Use the Order Status API automation event trigger in Automation Event-Triggered Flows. |
| **Order Summary Created** | Use the Order Summary Created automation event trigger in Automation Event-Triggered Flows. |
| **Payment Transaction** | Use the Payment Transaction automation event trigger in Automation Event-Triggered Flows. |
| **Price Drop** | Use the Price Drop automation event trigger in Automation Event-Triggered Flows. |
| **RCS Channel Subscription** | Use the RCS Channel Subscription automation event trigger in Automation Event-Triggered Flows. |
| **RCS Delivered Engagement** | Use the RCS Delivered Engagement automation event trigger in Automation Event-Triggered Flows. |
| **RCS Delivery Failure Engagement** | Use the RCS Delivery Failure Engagement automation event trigger in Automation Event-Triggered Flows. |
| **RCS Read Engagement** | Use the RCS Read Engagement automation event trigger in Automation Event-Triggered Flows. |
| **RCS Response Engagement** | Use the RCS Response Engagement automation event trigger in Automation Event-Triggered Flows. |
| **Re-Engagement** | Use the Re-Engagement automation event trigger in Automation Event-Triggered Flows. |
| **Referral Event Submission** | Use the Referral Event Submission automation event trigger in Automation Event-Triggered Flows. |
| **Replenishment** | Use the Replenishment automation event trigger in Automation Event-Triggered Flows. |
| **Send Distributed Marketing Message Event** | Use the Send Distributed Marketing Message Event automation event trigger in Automation Event-Triggered Flows. |
| **SMS Channel Subscription** | Use the SMS Channel Subscription automation event trigger in Automation Event-Triggered Flows. |
| **SMS Delivery Failure Engagement** | Use the SMS Delivery Failure Engagement automation event trigger in Automation Event-Triggered Flows. |
| **SMS Link Click Engagement** | Use the SMS Link Click Engagement automation event trigger in Automation Event-Triggered Flows. |
| **SMS Response Engagement** | Use the SMS Response Engagement automation event trigger in Automation Event-Triggered Flows. |

## Automation Actions Permissions

To edit a flow, users need permission for every action in the flow. Because flow designs differ, two flows of the same type can require different action permissions. A permission for one action doesn't replace access to other actions, general or flow-type access, or required product setup.

 
| Permission Name | Access the Permission Provides |
| --- | --- |
| **Add to Actionable List** | Use the Add to Actionable List automation action in flows. |
| **Add to Campaign** | Use the Add to Campaign automation action in flows. |
| **Assign to Queue** | Use the Assign to Queue automation action in flows. |
| **Assign to User** | Use the Assign to User automation action in flows. |
| **Convert Prospect** | Use the Convert Prospect automation action in flows. |
| **Create Consent** | Use the Create Consent automation action in flows. |
| **Create Task** | Use the Create Task automation action in flows. |
| **Einstein Decide Path** | Use the Einstein Decide Path automation action in flows. |
| **Forward to Bot or Agent** | Use the Forward to Bot or Agent automation action in flows. |
| **Individual Preferred Record Decision** | Use the Individual Preferred Record Decision automation action in flows. |
| **Manage Journeys** | Use Marketing Cloud Engagement journeys with campaign flows. |
| **Manage Marketing Cloud Engagement Emails** | Use Marketing Cloud Engagement emails with campaign flows. |
| **Notify Assigned User** | Use the Notify Assigned User automation action in flows. |
| **Notify User** | Use the Notify User automation action in flows. |
| **Remove from Actionable List** | Use the Remove from Actionable List automation action in flows. |
| **Send Data to Data Cloud** | Use the Data Cloud Ingestion API automation action in flows. |
| **Send Mobile App In-App Message** | Use the Send Mobile App In-App Message automation action in flows. |
| **Send Mobile App Message** | Use the Send Mobile App Message automation action in flows. |
| **Send Mobile App Newsflash Message** | Use the Send Mobile App Newsflash Message automation action in flows. |
| **Send Mobile Inbox Message** | Use the Send Mobile Inbox Message automation action in flows. |
| **Send Unified Messaging Email** | Use the Send Unified Messaging Email automation action in flows. |
| **Send Unified Messaging SMS** | Use the Send Unified Messaging SMS automation action in flows. |
| **Send Unified Messaging WhatsApp** | Use the Send Unified Messaging WhatsApp automation action in flows. |

## Find Permissions in Setup

In Setup, open a permission set and select **App Permissions**. Flow permissions appear in **Flow and Flow Orchestration**. **Flow Access** is a separate section.