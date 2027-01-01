---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f431dbb7c7e552216b3087c7d48eb96c25c36a5770d1d9c447b1759f14a7b969
title: Flow Approval Processes Version Properties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_ref_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c627304b6e4fd7952b8ba0d48f78b0ce7ce159f628fa99251a754d6e33fa23d4
description: A flow approval process version’s properties consist of its label and description. These values drive the field values that appear on the flow approval process’s detail page.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Approval Processes Version Properties

A flow approval process version’s properties consist of its label and description. These values drive the field values that appear on the flow approval process’s detail page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25.510204081632654%">
          <col style="width:74.48979591836735%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128326e64">Property</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128326e67">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d128326e64 ">
              <strong class="uicontrol"> Orchestration Label</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d128326e67 ">
              <p>The label for the flow approval process version. The label appears in the flow
                approval process detail page and list views. </p>
              <p style="margin-bottom:0;">You can edit the label for inactive
                flow approval processes and flow approval process versions. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d128326e64 ">
              <strong class="uicontrol">Orchestration API Name</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d128326e67 ">
              <p>The API name for the flow approval process. The API name is used to
                differentiate this flow approval process from other parts of Salesforce, such as in
                a URL or Lightning web component. <span>An API name can include underscores and alphanumeric
                  characters without spaces. It must begin with a letter and can’t end with an
                  underscore. It also can’t have two consecutive underscores.</span> The API name appears on the flow approval process detail page. </p>
              <p style="margin-bottom:0;">You can’t edit
                the API name after saving the flow approval process.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d128326e64 ">
              <strong class="uicontrol">Description</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d128326e67 ">
              <p>Differentiates the flow approval process version from other versions. The
                description appears in the flow approval process detail page and list views.</p>
              <p style="margin-bottom:0;">You
                can edit the description for inactive flow approval processes and flow approval
                process
                versions.</p>
            </td>

          </tr>
        </tbody>
      </table>