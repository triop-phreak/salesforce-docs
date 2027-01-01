---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc84acabc9efb40bbb92a7695375e73a30347d9f54f449af25946671acb929aa
title: "Flow Screen Component: Select Actionable List Member Status"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_select_actionable_list_mbr_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_actionable_list_mbr_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b397c813a501fabbbd7916511b93d3a790587328237dacfa9851365fb73f25e0
description: With this component, users can select the status for the actionable list members that are updated on the Actionable List screen.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Select Actionable List Member Status

With this component, users can select the status for the actionable list members that are updated on the Actionable List screen.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Select Actionable List Member Status flow screen component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_flowscreencomponents_select_actionable_list_mbr_status.jpg)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.551724137931032%">
          <col style="width:48.275862068965516%">
          <col style="width:30.17241379310344%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27421e77">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27421e80">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27421e83">Additional Information</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d27421e77 ">API Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27421e80 ">Use underscores and alphanumeric characters without spaces. Begin the name with
              a letter, don’t end the name with an underscore, and don’t use two consecutive
              underscores.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d27421e83 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Send Appointment Invitation to Actionable List Members flow</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d27421e77 ">Actionable List Definition ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27421e80 ">The ID of the actionable list definition used to fetch the statuses to select
              from for the actionable list members.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d27421e83 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Send Appointment Invitation to Actionable List Members flow</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d27421e77 ">Selected Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27421e80 ">The ID of the selected status for actionable list members.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d27421e83 ">
              <ul>
                <li>Type: Output</li>

                <li>Data type: String</li>

                <li>Used in: Send Appointment Invitation to Actionable List Members flow</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>