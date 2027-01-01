---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46c951af60a4f4acc1b7a1dda2e44880b5f6ef7a1e3f050082fb523967c68d0e
title: Flow Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_concepts_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_concepts_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0bb88df03137f4663af942e39ba6aa372df03b4fa55431f6b8b3ff55812833d
description: A flow's type determines which elements and resources you can add and how you can distribute the flow. For example, embed a screen flow on a page to gather information from visitors. Alternatively, distribute an autolaunched flow with a custom button that users select to run the flow in the background. Similarly, you can add a Custom Error element only in a record-triggered flow, whereas you can add a Choice resource type only in a screen flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Types

A flow's type determines which elements and resources you can add and how you can distribute the flow. For example, embed a screen flow on a page to gather information from visitors. Alternatively, distribute an autolaunched flow with a custom button that users select to run the flow in the background. Similarly, you can add a Custom Error element only in a record-triggered flow, whereas you can add a Choice resource type only in a screen flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

## Flow Types and Permissions

Manage Flow provides broad access to all flow types. Some flow types available in Marketing, Sales, and Data 360 use layered permissions. The available distribution methods in the table don't by themselves determine the supported permission model. See [Flow Types That Support Layered Permissions](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_permissions.htm&release=264.0.0&type=5) for the supported types.

To create or edit a flow that uses layered permissions, the required access depends on the specific flow type and configuration. The user needs **View Flows**, **Create or Edit Flows**, and the permission for the specific flow type. The user also needs access to every component in the Start element, and to every element and action in the flow. Two flows of the same type can need different component permissions because their designs differ. For permission details, see [Flow Permissions](https://help.salesforce.com/s/articleView?id=platform.automate_flow_concepts_permissions.htm&release=264.0.0&type=5 "Manage Flow provides broad access for all flow types. For supported flow types, layered permissions provide more specific access based on the flow type, design, and action.") and [Flow Permission Names and Behavior](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_permissions.htm&release=264.0.0&type=5 "Salesforce Flow permissions control who can view, create, edit, activate, and run flows. Learn how Manage Flow, View Flows, and layered permissions apply to supported flow types, Flow Orchestration, and Flow Approval Processes.").

**View Flows** respects sharing. In orgs with Marketing or Data 360, it provides read-only access to shared record-triggered, screen, and autolaunched flows from Lightning apps, but not from Setup. For Marketing flow types, **View All Non-Admin Flows** lets users open flows in Flow Builder in read-only mode.

Record-triggered flows, screen flows, and autolaunched flows don't support layered permissions. For broad access to these flow types, use **Manage Flow**.

Consider the requested action separately. View access doesn't by itself grant create or edit access, and permission requirements for activation, deactivation, deletion, debugging, and running can differ by flow type. See [Flow Permission Names and Behavior](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_permissions.htm&release=264.0.0&type=5 "Salesforce Flow permissions control who can view, create, edit, activate, and run flows. Learn how Manage Flow, View Flows, and layered permissions apply to supported flow types, Flow Orchestration, and Flow Approval Processes.") for the current permission guidance.

For the complete list of flow types that support layered permissions, see [Flow Types That Support Layered Permissions](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_permissions.htm&release=264.0.0&type=5).

## Standard Flow Types

These flow types are supported in Flow Builder.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:15.116279069767444%">
          <col style="width:34.883720930232556%">
          <col style="width:34.883720930232556%">
          <col style="width:15.116279069767444%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50604e140">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50604e143">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50604e146">Available Distribution Methods</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50604e149">Supported in Translation Workbench?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Action Cadence Autolaunched Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches after a sales step is completed. This type of flow runs in the
              background without user interaction. </td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">Sales </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Action Cadence Step Screen Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches from a cadence step. This type of flow collects or displays
              information and requires user interaction.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">Sales </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Activation-Triggered Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when an activation is published. This type of flow runs in the
              background without user interaction.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 "><span>Data 360</span>, Marketing Cloud Growth or Advanced with <span>Data 360</span></td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Activity-Object Matching Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when Einstein Activity Capture detects and captures a new activity,
              such as an email. This type of flow runs in the background without user interaction.
              Requires the Sync Email as Salesforce Activity setting to be enabled. </td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">Sales </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Autolaunched No Trigger Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when invoked by a supported distribution method. This autolaunched
              flow runs in the background and doesn’t require user interaction. This flow type
              doesn’t support screens, local actions, choices, or choice sets. </td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">
              <ul>
                <li>Processes</li>

                <li>Subflow elements</li>

                <li>Custom Apex classes</li>

                <li>REST API</li>

                <li>Flow Orchestration</li>

                <li>Web tabs</li>

                <li>Custom buttons or custom links</li>

                <li>Visualforce pages</li>

              </ul>
            </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Autolaunched Flow Approval Process</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when invoked by Apex, REST API, custom buttons, or custom links. A
              flow approval process lets you create a multi-step, multi-user approval process.
              Includes the <samp class="parmname">recordId</samp>, <samp class="parmname">submitter</samp>, and
              <samp class="parmname">submissionComments</samp> input variables.
            </td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">
              <ul>
                <li>Custom Apex classes</li>

                <li>Custom buttons or custom links</li>

              </ul>
            </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Autolaunched No Trigger Orchestration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when invoked by Apex, REST API, custom buttons, or custom links. With
              an orchestration, you can create a multi-step, multi-user process.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">
              <ul>
                <li>Custom Apex classes</li>

                <li>REST API</li>

                <li>Custom buttons or custom links</li>

              </ul>
            </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Automation Event-Triggered Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when an automation event such as a form submission is received. This
              type of flow runs in the background without user interaction.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">
              <p>Data 360, Starter, or Marketing Cloud Growth</p>
              <ul>
                <li>Automations Lightning app</li>

                <li>Marketing 360 Lightning app on the Flows tab</li>

              </ul>
            </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> No </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Broadcast Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when referenced by Apex, REST API, or a subflow element.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 "><span>Data 360</span>, Marketing Cloud Growth or Advanced with <span>Data 360</span></td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Campaign Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when activated or when scheduled for campaign members. Create this
              flow type by selecting Audience Flow in Flow Builder and choosing Campaign as the
              audience source. This type of flow runs in the background without user interaction. </td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">
              <p>Data 360, Starter, Pro Suite, or Marketing Cloud Growth</p>
              <ul>
                <li>Automations Lightning app</li>

                <li>Marketing 360 Lightning app on the Flows tab</li>

              </ul>
            </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> No </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Cart Async Autolaunched Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when invoked by a cart change, such as an add to cart. This type of
              flow runs in the background without user interaction.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">Commerce </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Checkout Screen Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Create a screen flow that implements a Commerce checkout process. This type of
              flow collects or displays information and requires user interaction.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">
              <p>Use this Experience Builder component to add this flow to your store.</p>
              <ul>
                <li>Checkout</li>

              </ul>
            </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">CMS Workflow Orchestration Autolaunched Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when invoked from the Workflows component in a CMS workspace. With
              this type of orchestration, you can create a multi-step, multi-user process to
              create, edit, organize, and manage digital content from a centralized location.
              Includes the <samp class="parmname">mContentVariantId</samp> and
              <samp class="parmname">mContentSpaceId</samp> input variables. This type of flow runs in
              the background without user interaction. For more information, see <a href="https://help.salesforce.com/s/articleView?id=xcloud.cms_workflows.htm&amp;language=en_US" target="_blank">CMS Workflows and Approvals</a>.
            </td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">Salesforce CMS in the Digital Experiences app</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Contact Request Screen Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when invoked by a customer to enter contact details into a
              self-service form. This type of flow collects or displays information and requires
              user interaction.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">
              <p>Use one of these Experience Builder components to add this flow.</p>
              <ul>
                <li>Contact Request Button &amp; Flow—Launch the flow in a window.</li>

                <li>Flow—Embed the flow directly on the page.</li>

              </ul>
            </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Data Capture Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when invoked by a user in the Field Service mobile app. Supports
              creating, updating, and pre-filling records based on data from related records in
              the flow. This type of flow requires user interaction.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">Field Service mobile app</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Data Cloud-Triggered Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when conditions for a Data Cloud data model object (DMO) or calculated
              insight object (CIO) are met. This type of flow runs in the background without user
              interaction.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">&nbsp;</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Discovery Framework Data Capture Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when invoked by a user in the Field Service mobile app to create forms
              using assessment questions from Discovery Framework. This type of flow collects or
              displays information and requires user interaction.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">Field Service mobile app</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Evaluation Autolaunched Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when invoked by an orchestration to evaluate custom criteria for a
              stage or step. Setting <samp class="parmname">isOrchestrationConditionMet</samp> to True
              signals that the criteria are met and discards all other output variables. This type
              of flow runs in the background without user interaction. </td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">
              <ul>
                <li>Orchestration stage custom exit condition</li>

                <li>Orchestration interactive step custom entry or exit condition</li>

                <li>Orchestration background step custom entry or exit condition when configured
                  to run in System Context Without Sharing</li>

              </ul>
            </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Event-Driven Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when an event is received. This type of flow runs in the background
              without user interaction. Requires the Flows: Lightning App and Flow Builder:
              Citizen flows org permissions, and the View Flows and Create or Edit Flows user
              permissions.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">
              <p>Starter, Pro Suite, or Marketing Cloud Growth</p>
              <ul>
                <li>Automations Lightning app</li>

                <li>Marketing 360 Lightning app on the Flows tab</li>

              </ul>
            </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">External System Change-Triggered Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when a third-party system is polled and the results indicate a change
              in the connected external system.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">MuleSoft for Flow: Integration</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Field Service Mobile Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when invoked by a user in the Field Service mobile app. This type of
              flow collects or displays information and requires user interaction. </td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">Field Service mobile app</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Embedded Appointment Management Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Lets users schedule, modify, and cancel an appointment from a web page through
              Embedded Appointment Booking. This flow type requires user interaction.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">Embedded Appointment Booking</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Form-Triggered Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when a web visitor submits a marketing form. This type of flow runs in
              the background without user interaction. Requires Flows: Lightning App and Flow
              Builder: Citizen flows org permissions and View Flows, Create or Edit Flows, and
              Create or Modify Form-Triggered Flows user permissions.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">
              <p>Marketing Cloud Growth</p>
              <ul>
                <li>Automations Lightning app</li>

                <li>Marketing 360 Lightning app on the Flows tab</li>

              </ul>
            </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> No </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">List Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when activated or when scheduled for each member in a selected
              actionable list. Create this flow type by selecting an Audience Flow in Flow Builder
              and choosing List as the audience source. This type of flow runs in the background
              without user interaction. </td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">
              <p>Data 360, Starter, Pro Suite, or Marketing Cloud Growth</p>
              <ul>
                <li>Automations Lightning app</li>

                <li>Marketing 360 Lightning app on the Flows tab</li>

              </ul>
            </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> No </td>

          </tr>

          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Identity User Registration Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when a user logs in via a single sign-on (SSO) process that uses the
              authentication provider framework. After the third-party identity provider
              authenticates the user, the flow creates a user or updates an existing user. This
              type of flow runs in the background without user interaction.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">SSO configurations that use an authentication provider</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Indicator Result Screen Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when initiated by a user to calculate and create indicator results for
              a selected indicator performance period.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">Outcome Management</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Individual-Object Linking Screen Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when invoked by a service rep to link a record such as a case or
              messaging session to a contact, lead, person account, or employee. This type of flow
              collects or displays information and requires user interaction.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">Service </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Loyalty Management Autolaunched Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when invoked by a loyalty program process, and contains Assignment,
              Decision, and Action elements. The Action element in this type of flow supports Apex
              and quick actions. This type of flow runs in the background without user
              interaction.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">Loyalty Management app</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Mortgage Lending Screen Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when invoked by a user to provide Financial Services mortgage
              application details. This type of flow requires user interaction. </td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">Financial Services </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Platform Event Triggered Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when a platform event message is published. This type of flow runs in
              the background without user interaction.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">Define the platform event in Setup under Platform Events. Publish a message to
              launch the flow.</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Prompt Template Capability-Triggered Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches from a prompt template and adds prompt instructions to it. Runs in the
              background without user interaction.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">Prompt Builder</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">On-Demand Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when referenced by the REST API. This autolaunched flow runs in the
              background.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">Data 360, Marketing Cloud Next Growth and Advanced editions</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Omni-Channel Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when a customer initiates a chat, voice, or messaging conversation and
              routes the work item to a queue, skill, agent, or bot. This type of flow runs in the
              background without user interaction.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">&nbsp;</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> No </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Recommendation Strategy Autolaunched Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Builds a personalized list of recommendations for users. When a user responds
              to a recommendation, that recommendation launches its assigned flow. This flow type
              is used by Einstein Next Best Action.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">
              <ul>
                <li>Einstein Next Best Action component on Lightning pages</li>

                <li>Suggested Actions component on Experience Cloud pages</li>

                <li>Visualforce pages</li>

              </ul>
            </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Record Query Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when activated or when scheduled for a set of records matching
              specified criteria. Create this flow type by selecting Audience Flow in Flow Builder
              and choosing Record as the audience source. This type of flow runs in the background
              without user interaction. </td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">
              <p>Data 360, Starter, Pro Suite, or Marketing Cloud Growth</p>
              <ul>
                <li>Automations Lightning app</li>

                <li>Marketing 360 Lightning app on the Flows tab</li>

              </ul>
            </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> No </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Record-Triggered After Save Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches and runs in the background after a record change is saved.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">A record-triggered after-save flow runs only when a record is saved. It can
              update the triggering record and unrelated records, and it can send email.</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Record-Triggered After Save Flow Approval Process</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when a record is created or updated. A flow approval process lets you
              create a multi-step, multi-user approval process. </td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">A record-triggered after save flow approval process runs only when a record is
              created or updated.</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Record-Triggered After Save Orchestration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Starts automatically when a record is created or updated. An orchestration can
              include interactive steps assigned to users. See <a href="https://help.salesforce.com/s/articleView?id=platform.orchestrator_concepts_type.htm&amp;release=264.0.0&amp;type=5" title="An orchestration’s type determines how the orchestration can be distributed.">Orchestration Types</a> for Flow Orchestration availability.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">A record-triggered after save orchestration runs only when a record is created
              or updated.</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Record-Triggered Before Delete Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when a record is deleted. This type of flow runs in the background
              without user interaction. A before-delete flow can update the record being deleted
              before it moves to the Recycle Bin.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">A record-triggered before delete flow runs when a record is flagged for
              deletion and runs in the background without user interaction.</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Record-Triggered Before Save Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when a record is created or updated, before the record is saved.
              Supported elements include Assignment, Decision, Get Records, Loop, Update Records
              (for the triggering record), Custom Error, and Collection Filter.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">A record-triggered before save flow runs only when a record is created or
              updated, can make changes only to the triggering record, and runs in the background
              without user interaction.</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Schedule-Triggered Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Runs at a specified time and frequency, either once for each record in a batch
              that meets the criteria or once with no object selected. This flow type doesn’t
              support user interaction, screens, local actions, choices, or choice sets.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 "> A schedule-triggered flow runs only at the scheduled time and
              frequency.</td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Screen Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Guides users through a business process when launched from a supported
              distribution method. This flow type requires user interaction because it includes
              screens, local actions, steps, choices, or dynamic choices. Screen flows don’t
              support Wait elements.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">
              <ul>
                <li>Flow actions</li>

                <li>Lightning pages</li>

                <li>Experience Builder pages</li>

                <li>Custom Aura components</li>

                <li>Custom Lightning web components</li>

                <li>Custom buttons or custom links</li>

                <li>Flow Orchestration</li>

                <li>Web tabs</li>

                <li>Direct flow URLs</li>

                <li>Visualforce pages</li>

                <li>Lightning Out</li>

                <li>Embedded Service deployments</li>

              </ul>
            </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> Yes </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">Segment Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">Launches when activated or when scheduled for qualified <span>Data 360</span> segment members. Create this flow type by selecting
              Audience Flow in Flow Builder and choosing Segment as the audience source. This type
              of flow runs in the background without user interaction.</td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">
              <p>Data 360, Starter, Pro Suite, or Marketing Cloud Growth</p>
              <ul>
                <li>Automations Lightning app</li>

                <li>Marketing 360 Lightning app on the Flows tab</li>

              </ul>
            </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> No </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e140 ">User Provisioning Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e143 ">
              <p>Launches when invoked by a user to create a user account and link it to a
                third-party service or app. This flow type can include screens or run without them.
                It requires the <samp class="parmname">User</samp>, <samp class="parmname">UserProvAccount</samp>,
                <samp class="parmname">UserProvisioningRequest</samp>, and <samp class="parmname">reconOffset</samp>
                input variables. It returns the <samp class="parmname">Status</samp>,
                <samp class="parmname">Details</samp>, <samp class="parmname">ExternalUserId</samp>,
                <samp class="parmname">ExternalUsername</samp>, <samp class="parmname">ExternalEmail</samp>,
                <samp class="parmname">ExternalFirstName</samp>, <samp class="parmname">ExternalLastName</samp>,
                <samp class="parmname">reconState</samp>, and <samp class="parmname">nextReconOffset</samp> output
                variables.
              </p>
              <p style="margin-bottom:0;">For example, use this flow type to customize the user provisioning
                configuration for a connected app to link Salesforce users with their Google Apps
                accounts.</p>
            </td>

            <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d50604e146 ">A user provisioning flow can be implemented only by associating it with a
              connected app when running the User Provisioning Wizard. </td>

            <td data-label="Supported in Translation Workbench?" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d50604e149 "> No </td>

          </tr>
        </tbody>
      </table>

## Other Flow Types

Not all flow types are supported in Flow Builder. Some flow types are used only in other parts of Salesforce, so they’re not listed on the Flows page in Setup. However, the list of paused flow interviews can include these types.

  
| Type | Description | Supported in Translation Workbench? |
| --- | --- | --- |
| Customer Lifecycle Record-Triggered After Save Flow | Launches after a customer lifecycle map is saved. This flow type changes records related to the triggering record. This type of flow runs in the background without user interaction. | Yes |
| Digital Form Screen Flow | Launches from app extensions. This type of flow collects or displays information and requires user interaction. | Yes |
| Employee Service Catalog Item Screen Flow | Launches when invoked by a user to browse and order items from the Employee Service Catalog. This type of flow collects or displays information and requires user interaction. | No |
| Process Builder Autolaunched Process | Launches when invoked from a Process Builder process. This type of flow runs in the background without user interaction. | No |
| Process Builder Custom Event Process | Launches a Process Builder process when a custom event message is received. This type of process runs in the background without user interaction. | No |
| Process Builder Workflow | Launches when a record is created or updated. This type of process runs in the background without user interaction. | No |
| Survey Enrich Autolaunched Flow | Launches in the context of a survey response and can’t run without a corresponding survey. Use it to conditionally map a response to a record, create records, or send notifications. This type of flow runs in the background without user interaction. | No |
| Transaction Security Autolaunched Flow | Launches when Condition Builder evaluates a security policy. Used to declaratively build customized security policies to protect data. This type of flow runs in the background without user interaction. | No |
| Managed Content Autolaunched Flow | Launches when invoked by the ManagedContentRelease translator. This type of flow runs in the background without user interaction. | Yes |
| Scheduler Appointments Screen Flow | Launches when invoked by a user to schedule appointments in Salesforce Scheduler. This type of flow collects or displays information and requires user interaction. | Yes |

#### See Also

- [Flow Version Properties](https://help.salesforce.com/s/articleView?id=platform.flow_ref_properties.htm&release=264.0.0&type=5 "A flow version’s properties consist of its label, description, interview label, and type. These properties drive the field values that appear on the flow’s detail page.")
- [User Provisioning for Connected Apps](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_user_provisioning.htm&language=en_US)
- [Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger.htm&release=264.0.0&type=5 "In the Start element of a triggered flow, you can specify what starts a flow. For example, the flow trigger can be a schedule or the new and changed records of a specified object. Without a trigger, you need to set up other things to launch the flow, such as custom buttons, processes, Apex classes, or even Einstein Bots.")