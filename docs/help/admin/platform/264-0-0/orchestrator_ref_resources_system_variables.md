---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec08ef809381fee211eb0c67b3805bf0e60dcf15564158d69dcac3abd46e2971
title: $Flow Global Variables Flow Orchestration Resource
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_ref_resources_system_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_resources_system_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e761bca519df974440a78155d75ca4e62d279c65b31a9df8e5c677e4713b9ca
description: A $Flow global variable provides information about the running orchestration. Some variables contain system-provided values. You can update the other variables throughout the orchestration by storing output values in the variables.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# `$Flow` Global Variables Flow Orchestration Resource

A `$Flow` global variable provides information about the running orchestration. Some variables contain system-provided values. You can update the other variables throughout the orchestration by storing output values in the variables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:22.22222222222222%">
        <col style="width:44.44444444444444%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d288085e69">Global Variable</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d288085e72">Label</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d288085e75">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Global Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e69 ">
            <code>$Flow.CurrentDate</code>
          </td>

          <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e72 ">Running Flow Interview &gt; CurrentDate</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e75 ">Date when the flow interview executes the element that references the global
            variable.</td>

        </tr>
        <tr class="">
          <td data-label="Global Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e69 ">
            <code>$Flow.CurrentDateTime</code>
          </td>

          <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e72 ">Running Flow Interview &gt; CurrentDateTime</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e75 ">Date and time when the flow interview executes the element that references the
            global variable.</td>

        </tr>
        <tr class="">
          <td data-label="Global Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e69 ">
            <code>$Flow.CurrentRecord</code>
          </td>

          <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e72 ">Running Flow Interview &gt; CurrentRecord</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e75 ">ID of a related record. The value must be a single ID for a valid object. All
            custom objects and most standard objects are valid.</td>

        </tr>
        <tr class="">
          <td data-label="Global Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e69 ">
            <code>$Flow.CurrentStage</code>
          </td>

          <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e72 ">Running Flow Interview &gt; CurrentStage</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e75 ">
            <p>The currently selected stage. </p>
            <p style="margin-bottom:0;">Not supported for Flow
              Orchestration.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Global Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e69 ">
            <code>$Flow.FaultMessage</code>
          </td>

          <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e72 ">Running Flow Interview &gt; FaultMessage</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e75 ">System fault message that can help flow administrators troubleshoot runtime
            issues.</td>

        </tr>
        <tr class="">
          <td data-label="Global Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e69 ">
            <code>$Flow.InterviewGuid</code>
          </td>

          <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e72 ">Running Flow Interview &gt; InterviewGuid</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e75 ">Unique identifier for the interview.</td>

        </tr>
        <tr class="">
          <td data-label="Global Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e69 ">
            <code>$Flow.InterviewStartTime</code>
          </td>

          <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e72 ">Running Flow Interview &gt; InterviewStartTime</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d288085e75 ">Date and time when the flow interview started.</td>

        </tr>
      </tbody>
    </table>