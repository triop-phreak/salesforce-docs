---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38d4749099ca9a048884697597f72d51f21312dfff60382ae2b6a49083370701
title: Flow Orchestration Version Properties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_ref_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f70c6bfb52f571bf948a5b0080c4a9c160f54f1673139f7a06f4b35103e43220
description: An orchestration version’s properties consist of its label and description. These values drive the field values that appear on the orchestration’s detail page.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Orchestration Version Properties

An orchestration version’s properties consist of its label and description. These values drive the field values that appear on the orchestration’s detail page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25.510204081632654%">
          <col style="width:74.48979591836735%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68716e64">Property</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68716e67">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e64 "><strong class="uicontrol">Orchestration Label</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e67 ">
              <p>The label for the orchestration version. The label appears in the orchestration
                detail page and list views. </p>
              <p style="margin-bottom:0;">You can edit the label for inactive orchestrations
                and orchestration versions. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e64 "><strong class="uicontrol">Orchestration API Name</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e67 ">
              <p>The API name for the orchestration. The API name differentiates this
                orchestration from other parts of Salesforce, such as in a URL or Lightning web
                component. <span>An API name can include underscores and alphanumeric
                  characters without spaces. It must begin with a letter and can’t end with an
                  underscore. It also can’t have two consecutive underscores.</span> The API name appears on the orchestration detail page. </p>
              <p style="margin-bottom:0;">You can’t edit the API
                name after saving the orchestration.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e64 "><strong class="uicontrol">Description</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e67 ">
              <p>Differentiates the orchestration version from other versions. The description
                appears in the orchestration detail page and list views.</p>
              <p style="margin-bottom:0;">You can edit the
                description for inactive orchestrations and orchestration versions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e64 "><strong class="uicontrol">How to Run the Orchestration</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e67 ">
              <p>Determines the context that the orchestration runs in. </p>
              <p>For orchestrations
                running in API version 60 and later, all orchestrations run in system context
                without sharing.</p>
              <p>For orchestrations running in API version 59 and earlier,
                you can run the orchestration in system context with sharing or system context
                without sharing. By default, the context that the orchestration runs in depends on
                how it’s launched.</p>
              <ul>
                <li>User or System Context—Depends on How Flow Is Launched</li>

                <li>System Context with Sharing—Enforces Record-Level Access</li>

                <li>System Context Without Sharing—Access All Data</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e64 "><strong class="uicontrol">Source Template</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e67 ">The orchestration template that the current orchestration is based on.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e64 "><strong class="uicontrol">Template</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e67 ">
              <p>Specifies whether the orchestration is a template. </p>
              <p>When a template is installed from a managed package, the subscriber can view the
                orchestration and save it as a new, editable orchestration. However, when a
                subscriber installs a non-template orchestration from a managed package, they can
                only activate and deactivate it.</p>
              <p style="margin-bottom:0;">Suppose that your company needs an orchestration that differs slightly for each
                country where you do business. You can create or install a template for the base
                orchestration and then clone it to create each country-specific orchestration.
                Even if you don’t use managed packages, you can use this field to identify the
                base orchestration.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e64 "><strong class="uicontrol">Original Orchestration</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e67 ">The label of the original, packaged orchestration that the current
              orchestration overrides. When active, this orchestration runs instead of the
              packaged orchestration.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e64 "><strong class="uicontrol">Overridable</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e67 ">Indicates whether users can create a linked, customizable version of this
              orchestration. The customized version inherits changes from the original
              orchestration while maintaining customizations. Only one active customized version
              can exist per original orchestration.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e64 "><strong class="uicontrol">API Version for Running the Orchestration</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e67 ">
              <p>Specifies which versioned run-time behavior improvements the orchestration
                adopts. </p>
              <p>Changing this field requires the Manage Flow permission. Before you
                select a new API version, review all run-time improvements delivered between the
                currently selected API version and the new API version. You can find all
                orchestration run-time improvements for an API version in the Salesforce Release
                Notes.</p>
              <p>By default, when you create an orchestration, it runs in the latest
                API version. New orchestrations and orchestration versions inherit the run-time
                API version from the original orchestration.</p>
              <p style="margin-bottom:0;">The run-time API version
                doesn’t change as future Salesforce releases roll out. You decide when, if ever,
                to change the API version for running each orchestration version. By using this
                field, you can test and upgrade your orchestrations individually and at your own
                pace.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e64 "><strong class="uicontrol">Interview Label</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68716e67 ">
              <p>The label for the orchestration’s runs. This label appears in several areas.</p>
              <ul>
                <li>Paused interview list views in Setup</li>

                <li>Orchestration run list view in the Automation app</li>

                <li>Paused Interviews component on the Home page or in an Experience Builder
                  Site</li>

                <li>Paused Interview item in the Salesforce mobile app</li>

                <li>Actions &amp; Recommendations component in a Lightning page</li>

                <li>Details tab of the Flow Interview item in the Automation app</li>

                <li><code>InterviewLabel</code> of the corresponding
                  <code>FlowInterview</code> record
                </li>

              </ul>
              <p>You can edit the label for inactive orchestrations and orchestration
                versions. by default, the label contains the orchestration name and the
                <code>{!$Flow.CurrentDateTime}</code> global variable.
              </p>
              <p style="margin-bottom:0;">Use a text
                template defined in the orchestration to reference other resources in the label.
                For example, <code><var>Orchestration Name</var> - {!Account.Name} -
                    {!$Flow.CurrentDateTime}.</code></p>
            </td>

          </tr>
        </tbody>
      </table>