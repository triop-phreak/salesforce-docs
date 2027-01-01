---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eaf251ec680aba4bff949c18535ff6f84805430dd3fc935dc1ae8f3f186df141
title: "Flow Screen Component: Select Work Type Groups"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_select_worktype_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_worktype_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b6606389928d3d2c15397a8b72deb4a0781a6420f2c74ab60bc59e98125b49c
description: Enables users to select a work type group (appointment topic) for a service appointment.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Select Work Type Groups

Enables users to select a work type group (appointment topic) for a service appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Image of the screen that enables users to select work type groups.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_flowscreencomponents_select_work_type_groups.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.551724137931032%">
          <col style="width:48.275862068965516%">
          <col style="width:30.17241379310344%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12651e74">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12651e77">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12651e80">Additional Information</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e74 ">API Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e77 ">
              <p style="margin-bottom:0;">Use underscores and alphanumeric characters without spaces. Begin the name with a letter,
                don’t end the name with an underscore, and don’t use two consecutive underscores.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: All outbound and inbound flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e74 ">Additional Information</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e77 ">
              <p>The additional information of the work type group. </p>
              <p>If multiple values exist, they’re stored as comma-separated values.</p>
              <p>This attribute is used only when a value is set for the Work Type Group attribute.</p>
              <p style="margin-bottom:0;">Example: Investment Banking, Mobile Banking</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e74 ">Comments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e77 ">
              <p>The comments for the work type group.</p>
              <p style="margin-bottom:0;">This value is used only when a value is set for the Work Type Group attribute and Other
                is selected in the additional information section.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e74 ">Filter by Resource IDs</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e77 ">
              <p>The IDs for resources—stored as comma-separated values— that are used to
                filter work type groups. </p>
              <p>When a value is set, the component shows only the work type groups that contain the
                skills of these service resources.</p>
              <p style="margin-bottom:0;">Example: 0Hnxx0000004DdpCAE, 0Hnxx0000004DscCAE</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e74 ">Filter by Work Type Group IDs</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e77 ">
              <p>The IDs for work type groups —stored as comma-separated values— that are
                used to filter work type groups. </p>
              <p>When a value is set, the component shows only the work type groups that are associated
                with the work type group IDs.</p>
              <p>You can enter up to 1,000 IDs.</p>
              <p>If both Filter by Resource IDs and Filter by WorkTypeGroup IDs are entered, then
                Scheduler first filters the work type groups by the service resources with the associated
                skills. Scheduler then filters the filtered list by the work type group IDs.</p>
              <p style="margin-bottom:0;">Example: 0VSxx0000004D0GGAU</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e74 ">Service Resource</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e77 ">
              <p>The ID of the selected service resource.</p>
              <p>When a value is set, the component shows only work type groups whose skills match the
                service resource skills.</p>
              <p style="margin-bottom:0;">Example: 0Hnxx0000004DscCAE</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e80 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e74 ">Validations</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e77 ">
              <p>The error messages in the Select Work Type Groups component.</p>
              <p style="margin-bottom:0;">This value is auto-populated. For example, the attribute stores the error message that’s
                generated when a user tries to navigate to the next screen without selecting a work type
                group.</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e74 ">Work Type Group</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e77 ">
              <p>The ID of the selected work type group. </p>
              <p>When a value is set, the corresponding work type group is selected on the page by
                default.</p>
              <p style="margin-bottom:0;">Example: 0VSxx0000004D0GGAU</p>
            </td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d12651e80 ">
              <ul>
                <li>Type: Input and Output</li>

                <li>Data type: String</li>

                <li>Used in: All outbound, inbound, and guest flows</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Create Work Type Groups in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_create_work_type_groups.htm&release=264.0.0&type=5 "A work type group represents an appointment topic, such as home loan or investment. Create appointment topics that are relevant for your users.")