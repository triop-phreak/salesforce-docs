---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68501cd6cefd57125b18c065d33318f2903930ca0e466246731990906219784f
title: Customizable Values in Flows for the Emergency Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_customizable_values_in_flows_for_the_emergency_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_customizable_values_in_flows_for_the_emergency_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae9d7432f3b7393d9c44cc6833d8d240ecdc3d60ec8a3d754c21a65ddd87628b
description: This table lists each flow in Emergency Management and the values that are safe to customize.
products:
  - Energy and Utilities
release: "264"
---
# Customizable Values in Flows for the Emergency Management

This table lists each flow in Emergency Management and the values that are safe to customize.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101103e40">Flow</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101103e43">Type and Status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101103e46">Values You Can Customize</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e40 ">Create Call Out</td>

            <td data-label="Type and Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e43 ">Screen flow, Draft template</td>

            <td data-label="Values You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e46 ">The <code>workOrderFieldConfig</code> and
              <code>serviceAppointmentFieldConfig</code> constants (JSON that defines which fields
              appear on the inline work order and service appointment create forms); the
              <code>lastNDays</code> constant (default 7, the recency window for the work order
              picker); the <code>SuccessImage</code> constant; and six text templates for screen
              labels.
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e40 ">Generate Emergency Callout Roster</td>

            <td data-label="Type and Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e43 ">Autolaunched flow, Draft template</td>

            <td data-label="Values You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e46 ">The <code>MinimumQuantityRequired</code> constant (default 0) and three message
              constants: <code>NoServiceAppointmentError</code>,
              <code>InvalidCallOutRequirementMessage</code>, and
              <code>CallOutQueuingSuccess</code>. The validation decisions are the branch hooks. Keep
              the callOutId input and the <code>isSuccess</code>, <code>errorMessage</code>, and
              <code>successMessage</code> outputs.
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e40 ">Create Call Out Requirements</td>

            <td data-label="Type and Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e43 ">Record-triggered flow, Draft template</td>

            <td data-label="Values You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e46 ">The <code>InitialRequiredCount</code> (default 0) and
              <code>ResourceIncrement</code> (default 1) constants. The
              <code>IsMemberValid</code> decision, which is the eligibility gate (active resource,
              pay grade not blank, and resource type of technician); and the territory-member query that
              lists candidate resources. The flow sets <code>IsRequirementGenerated</code> to true as
              the hand-off to the workforce-availability flow.
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e40 ">Update Workforce Availability</td>

            <td data-label="Type and Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e43 ">Record-triggered flow, Draft template</td>

            <td data-label="Values You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e46 ">The entry criterion (<code>IsRequirementGenerated</code> equals true, keep it
              aligned with the Create Call Out Requirements flow), the requirement query filter, and the
              availability population branch. This flow has no constants or input and output
              variables.</td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e40 ">Initiate Call Out</td>

            <td data-label="Type and Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e43 ">Screen flow, Draft template</td>

            <td data-label="Values You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e46 ">The <code>AffectedLocationFormula</code> (assembles the street, city, and state)
              and <code>IncidentSubjectDisplay</code> (quotes the work order subject) formulas, plus
              the review, confirmation, and error screens. Notifications are delegated to the Send
              Emergency Callout Notifications subflow. Keep the <code>assignmentIds</code> and
              <code>recordId</code> inputs.
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e40 ">Send Emergency Callout Notifications</td>

            <td data-label="Type and Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e43 ">Autolaunched subflow, Active</td>

            <td data-label="Values You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e46 ">The <code>EmergencyCalloutNotificationName</code> constant (default
              <code>Emergency_Callout_Notification</code>, change this to swap the custom
              notification type) and the <code>Compute_Body</code> and
              <code>Compose_Error_Message</code> formulas that set the notification wording. This is
              the only active flow of the eight, so clone it and edit the copy with care. Keep the
              <code>resourceCallOutAssignmentIds</code>, <code>workOrderId</code>, and
              <code>dispatcherComment</code> inputs.
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e40 ">Expire Emergency Callout Attempt</td>

            <td data-label="Type and Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e43 ">Record-triggered flow, Draft template</td>

            <td data-label="Values You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e46 ">
              <p style="margin-bottom:0;">This flow has no constants and no input or output variables. It's a
                <code>ResourceCallOutAttempt</code> after-save flow that runs on record creation and
                updates with a required-change-to-meet-criteria condition.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e40 ">Call Out Rank Resources</td>

            <td data-label="Type and Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e43 ">Autolaunched flow, Draft template</td>

            <td data-label="Values You Can Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d101103e46 ">The <var>schedulingPolicyName</var> variable (default Emergency) and the
              <samp class="parmname">NoServiceAppointmentError</samp> constant. The
              <samp class="parmname">IsServiceAppointmentAssigned</samp> decision is the branch hook. Add a flow
              input variable for the callout requirement ID so that the Add Resource modal can scope
              ranking to the selected pay grade.
            </td>

          </tr>
        </tbody>
      </table>