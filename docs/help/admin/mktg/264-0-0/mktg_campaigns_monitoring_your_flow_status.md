---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6e31a18eb9c9474f190868949cf594b56dc0470be92fd60f58464754816a7b8
title: Flow Status Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_campaigns_monitoring_your_flow_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_monitoring_your_flow_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f676a57ec74b78a35fee2db7cb36c4cacfa7571abaa66ed1feb013dff77f0a8c
description: The tasks that are available or restricted on a flow at a particular time are defined by its status. Individual flow occurrences generate their own statuses, which can help you understand why something didn't occur as expected.
products:
  - Marketing
release: "264"
---
# Flow Status Reference

The tasks that are available or restricted on a flow at a particular time are defined by its status. Individual flow occurrences generate their own statuses, which can help you understand why something didn't occur as expected.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> or <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

## Flow Statuses

A flow status provides information about what's going on behind the scenes, and what tasks you can complete at a given time. To make sure the right people are notified when a flow encounters an error, [review your process automation settings](https://help.salesforce.com/s/articleView?id=platform.flow_troubleshoot_error_email.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41926e78">Flow Status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41926e81">Details</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41926e84">Available Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Flow Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e78 ">Preparing</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e81 ">The flow is preparing resources, but hasn’t started processing data
              yet.</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e84 ">
              <ul>
                <li>Edit</li>

                <li>Pause</li>

                <li>Save as a new version</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e78 ">Activated</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e81 ">The flow is running.</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e84 ">
              <ul>
                <li>Edit</li>

                <li>Pause</li>

                <li>Save as a new version</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e78 ">Finishing</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e81 ">The flow is continuing to process people or data that were in the flow when it
              was canceled. It doesn’t accept anything new.</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e84 ">
              <ul>
                <li>Edit</li>

                <li>Pause</li>

                <li>Save as a new version</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e78 ">Completed</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e81 ">The flow finished running.</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e84 ">
              <ul>
                <li>Save as a new version</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e78 ">Scheduled</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e81 ">The flow hasn’t started running.</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e84 ">
              <ul>
                <li>Deactivate</li>

                <li>Edit</li>

                <li>Save</li>

                <li>Save as a new version</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e78 ">Canceled</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e81 ">The flow was paused and deactivated.</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e84 ">
              <ul>
                <li>Save as a new version</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e78 ">Draft</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e81 ">The flow hasn’t been activated yet</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e84 ">
              <ul>
                <li>Activate</li>

                <li>Edit</li>

                <li>Save</li>

                <li>Save as a new version</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e78 ">Error</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e81 ">The flow was stopped due to a problem.</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d41926e84 ">
              <ul>
                <li>Save as a new version</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Versions and Occurrences

A flow version is a named iteration that's created when you modify a flow and save it as a new version. Because flows are updated over time, it's common to save multiple versions.

Each time a flow version runs, it creates a flow version occurrence. To monitor the progress of flow version occurrences and view error details in case of failures, look for the Flows Version Occurrence related list on the flow record.

Here's what's included in the related list.

 
| Column Name | Indicates |
| --- | --- |
| Progress Status | Running status of a flow version occurrence |
| Error Details | Reason for a failed flow version occurrence |
| Entries | Number of times a flow version was started or triggered |
| Exits | Number of times the flow version completed successfully |
| Errors | Number of times the flow encountered errors during its execution |

#### See Also

- [_Salesforce Help_: Select Flow and Process Error Email Recipients](https://help.salesforce.com/s/articleView?id=platform.flow_troubleshoot_error_email.htm&language=en_US)