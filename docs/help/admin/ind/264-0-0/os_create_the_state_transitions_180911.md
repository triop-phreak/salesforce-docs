---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a8414c887d8002e30cfee3ab8acb8d5a2e6d9b3306d8826e2a4d468a62e064f
title: Create the State Transitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_create_the_state_transitions_180911.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_create_the_state_transitions_180911.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7eb97d75e602c9049023e399a558ddd85a96ba6c922c9f1415df5567e82a2c9e
description: You create the default and alternate State Transitions for your State Model in the State Model Version.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create the State Transitions

You create the default and alternate State Transitions for your State Model in the State Model Version.

To create the State Transitions in the Report Card State Model Version:

1. In the Vlocity State Model Version section of the Report Card State Model page, click the **Report Card State Model V1** link.
2. In the Vlocity State Transition section of the Report Card State Model V1 page, click **New**.
3. Specify the following settings for the Enrolled to Completed transition:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d179677e47">
                  <p style="margin-bottom:0;">Setting</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d179677e52">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e47 ">
                  <p style="margin-bottom:0;">Vlocity State Transition Name</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e52 ">
                  <p style="margin-bottom:0;">Enrolled to Completed</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e47 ">
                  <p style="margin-bottom:0;">From</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e52 ">
                  <p style="margin-bottom:0;">Enrolled</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e47 ">
                  <p style="margin-bottom:0;">To</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e52 ">
                  <p style="margin-bottom:0;">Completed</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e47 ">
                  <p style="margin-bottom:0;">Alternate</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e52 ">
                  <p style="margin-bottom:0;">Incomplete</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e47 ">
                  <p style="margin-bottom:0;">Default Transition</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e52 ">
                  <p style="margin-bottom:0;">(checked)</p>
                </td>
              </tr>
            </tbody>
          </table>
4. Click **Save & New**.
5. Repeat the previous two steps to create the transitions in the following table. After creating the last transition, click **Save**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d179677e137">
                  <p style="margin-bottom:0;">State Transition Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d179677e142">
                  <p style="margin-bottom:0;">From</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d179677e147">
                  <p style="margin-bottom:0;">To</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d179677e152">
                  <p style="margin-bottom:0;">Alternate</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d179677e157">
                  <p style="margin-bottom:0;">Default Transition</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="State Transition Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e137 ">
                  <p style="margin-bottom:0;">Enrolled to Incomplete</p>
                </td>
                <td data-label="From" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e142 ">
                  <p style="margin-bottom:0;">Enrolled</p>
                </td>
                <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e147 ">
                  <p style="margin-bottom:0;">Incomplete</p>
                </td>
                <td data-label="Alternate" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e152 ">
                  <p style="margin-bottom:0;">(blank)</p>
                </td>
                <td data-label="Default Transition" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e157 ">
                  <p style="margin-bottom:0;">(not checked)</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="State Transition Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e137 ">
                  <p style="margin-bottom:0;">Incomplete to Completed</p>
                </td>
                <td data-label="From" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e142 ">
                  <p style="margin-bottom:0;">Incomplete</p>
                </td>
                <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e147 ">
                  <p style="margin-bottom:0;">Completed</p>
                </td>
                <td data-label="Alternate" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e152 ">
                  <p style="margin-bottom:0;">(blank)</p>
                </td>
                <td data-label="Default Transition" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e157 ">
                  <p style="margin-bottom:0;">(not checked)</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="State Transition Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e137 ">
                  <p style="margin-bottom:0;">Completed to Passed</p>
                </td>
                <td data-label="From" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e142 ">
                  <p style="margin-bottom:0;">Completed</p>
                </td>
                <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e147 ">
                  <p style="margin-bottom:0;">Passed</p>
                </td>
                <td data-label="Alternate" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e152 ">
                  <p style="margin-bottom:0;">Failed</p>
                </td>
                <td data-label="Default Transition" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e157 ">
                  <p style="margin-bottom:0;">(checked)</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="State Transition Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e137 ">
                  <p style="margin-bottom:0;">Completed to Failed</p>
                </td>
                <td data-label="From" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e142 ">
                  <p style="margin-bottom:0;">Completed</p>
                </td>
                <td data-label="To" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e147 ">
                  <p style="margin-bottom:0;">Failed</p>
                </td>
                <td data-label="Alternate" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e152 ">
                  <p style="margin-bottom:0;">(blank)</p>
                </td>
                <td data-label="Default Transition" class="slds-cell-wrap" style="vertical-align:top;" headers="d179677e157 ">
                  <p style="margin-bottom:0;">(not checked)</p>
                </td>
              </tr>
            </tbody>
          </table>
6. Make sure the list of State Transitions looks like this:
    
    ![Vlocity State Transition List](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/reportcardstatemodeltransitions.png)

This is the last task in the current workflow. For the next task in the parent workflow, see [Workflow for Creating State Transition Rules](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_creating_state_transition_rules_181039.htm&release=264.0.0&type=5 "In Spring '20 and later releases, State Transition Rules (also called State Rules) determine whether transitions between states in a State Model can occur. A non-alternate State Transition can be subject to no rules, one rule, or multiple rules.").