---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 151d3d746e7910b9c5c6362381a3a8acbe4c437714cda1736194cd2c9525807d
title: Orchestration Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_concepts_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_concepts_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8edcdaa71a49208cbea72f609a875bbcb0a34b3a5f354bf66403a2901c17356
description: An orchestration’s type determines how the orchestration can be distributed.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Orchestration Types

An orchestration’s type determines how the orchestration can be distributed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

All orchestrations are made up of steps grouped within a series of stages. Interactive steps contain a screen flow and require user interaction. Background steps contain an autolaunched flow and don’t require user interaction. An orchestration’s type affects how an orchestration is launched.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d345697e67">Orchestration Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d345697e70">Available Distribution Methods</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d345697e73">Notes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Orchestration Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e67 ">Autolaunched Orchestration (No Trigger)</td>

          <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e70 ">
            <ul>
              <li>Custom Apex classes</li>

              <li>Custom buttons or custom links</li>

            </ul>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e73 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Orchestration Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e67 ">Record-triggered Orchestration</td>

          <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e70 ">A record-triggered orchestration runs only when a record is created or
            updated.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e73 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Orchestration Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e67 ">External System Change-Triggered Orchestration</td>

          <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e70 ">An external system change-triggered orchestration runs only when data changes in
            a supported external system.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e73 ">Requires the MuleSoft for Flow add-on.</td>

        </tr>
        <tr class="">
          <td data-label="Orchestration Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e67 ">Autolaunched Flow Approval Process (No Trigger)</td>

          <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e70 ">
            <ul>
              <li>Custom Apex classes</li>

              <li>Custom buttons or custom links</li>

            </ul>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e73 ">Used to create a flow approval process for Flow Approval Processes. Includes the
            <samp class="parmname">recordId</samp>, <samp class="parmname">submitter</samp>, and
            <samp class="parmname">submissionComments</samp> input variables. See <a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&amp;release=264.0.0&amp;type=5" title="As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths.">Automate Your Approvals with Flow Approval Processes</a>.
          </td>

        </tr>
        <tr class="">
          <td data-label="Orchestration Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e67 ">Record-Triggered Flow Approval Process</td>

          <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e70 ">A record-triggered flow approval process runs only when a record is created or
            updated.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e73 ">Used to create a flow approval process for Flow Approval Processes that’s
            triggered when a record to be reviewed is created or updated and meets specified
            criteria. See <a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&amp;release=264.0.0&amp;type=5" title="As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths.">Automate Your Approvals with Flow Approval Processes</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Orchestration Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e67 ">External System Change-Triggered Flow Approval Process</td>

          <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e70 ">An external system change-triggered flow approval process runs only when data
            changes in a supported external system.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e73 ">
            <p>Used to create a flow approval process for Flow Approval Processes that’s
              triggered when data in a supported external system changes. See <a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&amp;release=264.0.0&amp;type=5" title="As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths.">Automate Your Approvals with Flow Approval Processes</a>.</p>
            <p style="margin-bottom:0;">Requires the MuleSoft for Flow add-on.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Orchestration Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e67 ">Managed Content Authoring Workflow (Beta)</td>

          <td data-label="Available Distribution Methods" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e70 ">Salesforce CMS in the Digital Experiences app</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d345697e73 ">Used to create an orchestration for CMS. Includes the
            <samp class="parmname">mContentVariantId</samp> and <samp class="parmname">mContentSpaceId</samp> input
            variables. For more details, see <a href="https://help.salesforce.com/s/articleView?id=xcloud.cms_workflows.htm&amp;language=en_US" target="_blank">CMS Workflows and
              Approvals</a>.
          </td>

        </tr>
      </tbody>
    </table>