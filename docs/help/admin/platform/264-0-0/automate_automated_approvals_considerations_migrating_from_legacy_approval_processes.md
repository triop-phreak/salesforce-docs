---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53a6da3b8d6f21dce08d7d45e819043108bb2c698630c2d0a8e78ca40461b847
title: Considerations for Migrating from Approval Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_considerations_migrating_from_legacy_approval_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_considerations_migrating_from_legacy_approval_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 057b230e424540fd95d2f975694870d0aeddb9879ca25a8944d7a9731733aa8b
description: Before you design flow approval processes with Flow Approval Processes to replace approval processes created with Approval Processes, get familiar with the known gaps between the features.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Considerations for Migrating from Approval Processes

Before you design flow approval processes with Flow Approval Processes to replace approval processes created with Approval Processes, get familiar with the known gaps between the features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

## Known Gaps Between Flow Approval Processes and Approval Processes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:37.42690058479533%">
          <col style="width:29.239766081871345%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d95615e65">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d95615e68">Approval Processes</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d95615e71">Flow Approval Processes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e65 ">Submit for Approval Button</td>

            <td data-label="Approval Processes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e68 ">Select <strong class="uicontrol">Add the Submit for Approval button and Approval History related list
                to all record page layouts</strong> when you create an approval process by using the
              Jump Start Wizard or the Standard Setup Wizard.</td>

            <td data-label="Flow Approval Processes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e71 ">
              <ul>
                <li>No button is necessary to submit a record for approval when using a record-triggered
                  flow approval process.</li>

                <li>Create a custom button that references a flow approval process and add it to the record
                  page layout associated with the object to be reviewed.</li>

                <li>Create a custom button that references an autolaunched flow that calls an autolaunched
                  flow approval process f using the dynamic <a href="https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_run_flow_approval_process.htm&amp;release=264.0.0&amp;type=5" title="Run an active, autolaunched flow approval process with the specified inputs asynchronously. This action doesn’t submit a record for approvals that use Classic Approval Processes.">Request an Approval</a> action. </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e65 ">Entry Conditions</td>

            <td data-label="Approval Processes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e68 ">Specify entry conditions to start an approval only when those conditions are met. When
              someone submits an approval where the specified entry conditions aren’t met, they see an
              error message: <samp>No applicable approval process was
                found.</samp></td>

            <td data-label="Flow Approval Processes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e71 ">
              <ul>
                <li>Specify entry conditions as a part of the Start element of a record-triggered flow
                  approval process that automatically launches each time an affected record is created or
                  updated.</li>

                <li>To specify entry criteria in an autolaunched flow approval process, use one or more
                  background steps in the first stage and follow the stage with a Decision element.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e65 ">Select the Next Approver Manually</td>

            <td data-label="Approval Processes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e68 ">If Let the submitter choose the approver manually is enabled, then the submitter can
              select the approver manually from a list of all users, including users who are
              disabled.</td>

            <td data-label="Flow Approval Processes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e71 ">
              <p>Not supported. </p>
              <p style="margin-bottom:0;">All approvers are defined within the flow approval process. When you
                add an approval step, select the desired user, group, or queue. We recommend using a
                variable that determines the user, group, or queue at run time.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e65 ">Recall an Approval</td>

            <td data-label="Approval Processes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e68 ">If Allow submitters to recall approval requests is enabled.</td>

            <td data-label="Flow Approval Processes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e71 ">
              <ul>
                <li>Anyone with the Approval Admin system permission can recall any in-progress
                  approval.</li>

                <li>A submitter can recall any in-progress approval that they submitted.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e65 ">Approver Delegates</td>

            <td data-label="Approval Processes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e68 ">If The approver’s delegate may also approve this request is enabled, then an assigned
              approver or their delegate can complete a request.</td>

            <td data-label="Flow Approval Processes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e71 ">If an approver has a defined delegate, then the assigned approver or their delegate
              can complete a request.
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e65 ">Recall Actions</td>

            <td data-label="Approval Processes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e68 ">From Setup, in Approval Processes, select an approval process. Then add actions in the
              Recall Actions section.</td>

            <td data-label="Flow Approval Processes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e71 ">In Flow Builder, add a recall path to the Start element in a flow approval process. A
              recall path can contain only 1 stage, and the stage can contain only background steps. If
              the submission is recalled, the stage that was running and its related steps are canceled,
              and open approval work items are also canceled. The stage in the recall path then runs. When
              it’s completed, the approval submission is then recalled.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e65 ">Approval Email Template</td>

            <td data-label="Approval Processes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e68 ">You must define an email template to use with your approval.</td>

            <td data-label="Flow Approval Processes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e71 ">
              <ul>
                <li>Use the default email notification for assigned approvers, approver delegates, and for
                  submitters.</li>

                <li>Use text templates in your flow approval process to create custom email notifications
                  to your assigned approvers and their delegates. Reuse a text template in multiple steps,
                  or use different text templates for each approval step.</li>

                <li>When an approval work item is reassigned, the newly assigned approvers and approver
                  delegates always receive the default email notification.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e65 ">Emails to Group and Queue Members</td>

            <td data-label="Approval Processes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e68 ">Members of an assigned queue are each recipients of the approver email
              notification.</td>

            <td data-label="Flow Approval Processes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d95615e71 ">
              <ul>
                <li>When the Enable email approval response Process Automation Setting is selected, members
                  of an assigned group or queue and their delegates are each recipients of an approval email
                  notification. </li>

                <li>When the Enable email approval response Process Automation Setting is deselected,
                  approvers and their delegates are emailed differently.<ul>
                    <li>Members of an assigned group or queue each receive a blind carbon copy (bcc) of an
                      approval email notification.</li>

                    <li>Delegates of members of an assigned group or queue are each recipients of an approval
                      email notification.</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>