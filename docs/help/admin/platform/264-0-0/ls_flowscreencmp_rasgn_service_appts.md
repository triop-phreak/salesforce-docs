---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7f493914fed5012adcf3f9a3d0e38656a69d2f48a949107454bc0ff6e3a183e
title: "Flow Screen Component: Reassign Service Appointments"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_rasgn_service_appts.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_rasgn_service_appts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60f8f6bdca0b4ff38d2fe29ea9934bdf9323b83606fc753508679c2892d1484c
description: With this component, users can select alternate service resources to reassign an existing service resource's service appointments to.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Reassign Service Appointments

With this component, users can select alternate service resources to reassign an existing service resource's service appointments to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Reassign Service Appointments flow screen component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_flowscreencomponent_reassign_service_appointment.jpg)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.18213058419244%">
          <col style="width:38.83161512027491%">
          <col style="width:43.986254295532646%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17464e77">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17464e80">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17464e83">Additional Information</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e77 ">API Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e80 ">Use underscores and alphanumeric characters without spaces. Begin the name with a
              letter, don’t end the name with an underscore, and don’t use two consecutive
              underscores.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e83 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Reassign Multiple Service Appointments</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e77 ">Current Service Resource ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e80 ">The ID of a service resource whose service appointments are to be modified.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e83 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Reassign Multiple Service Appointments</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e77 ">Preferred Service Resource ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e80 ">Optional. The ID of the preferred service resource that's to be associated with the
              service appointment is to be modified.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e83 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Reassign Multiple Service Appointments</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e77 ">Start Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e80 ">The start date of the date range to modify appointments for.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e83 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Date</li>

                <li>Used in: Reassign Multiple Service Appointments</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e77 ">End Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e80 ">The end date of the date range to modify appointments for.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e83 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: Date</li>

                <li>Used in: Reassign Multiple Service Appointments</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e77 ">Service Territory ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e80 ">The ID of the service territory associated with the service appointments to be
              modified.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e83 ">
              <ul>
                <li>Type: Input</li>

                <li>Data type: String</li>

                <li>Used in: Reassign Multiple Service Appointments</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e77 ">Filtered Appointments Count</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e80 ">The total number of scheduled services appointments with the specified search
              criteria.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e83 ">
              <ul>
                <li>Type: Output</li>

                <li>Data type: Integer</li>

                <li>Used in: Reassign Multiple Service Appointments</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e77 ">Reassigned Appointments Count</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e80 ">The number of service appointments that were reassigned to a selected service
              resource.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e83 ">
              <ul>
                <li>Type: Output</li>

                <li>Data type: Integer</li>

                <li>Used in: Reassign Multiple Service Appointments</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e77 ">Failed Reassignments Count</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e80 ">The number of service appointments that can’t be reassigned to a selected service
              resource.</td>

            <td data-label="Additional Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d17464e83 ">
              <ul>
                <li>Type: Output</li>

                <li>Data type: Integer</li>

                <li>Used in: Reassign Multiple Service Appointments</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>