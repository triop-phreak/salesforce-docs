---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e6908128fe5d771aa15fc7eba35776e525c1b6916cddb397c2c455f2c067588
title: Create the Email Templates for the State Model Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_create_the_email_templates_for_the_state_model_example_181452.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_create_the_email_templates_for_the_state_model_example_181452.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bf64c236773835694605cfc01f40056b6256aec71b53f99086fd88f8792c153
description: The emails sent to students in the example use Email Templates.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create the Email Templates for the State Model Example

The emails sent to students in the example use Email Templates.

1. In Lightning Experience, click the App Launcher ![App Launcher Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_applauncher.jpg).
2. Type template in the Search field and select **Email Templates**.
3. Click **New Email Template**.
4. Specify the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d274998e52">
                  <p style="margin-bottom:0;">Setting</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d274998e57">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e52 ">
                  <p style="margin-bottom:0;">Email Template Name</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e57 ">
                  <p style="margin-bottom:0;">CourseIncomplete</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e52 ">
                  <p style="margin-bottom:0;">Folder</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e57 ">
                  <p style="margin-bottom:0;">Public Email Templates</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e52 ">
                  <p style="margin-bottom:0;">Subject</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e57 ">
                  <p style="margin-bottom:0;">Course Incomplete</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e52 ">
                  <p style="margin-bottom:0;">HTML Value</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e57 ">
                  <p style="margin-bottom:0;">You haven't completed the course. Currently your grade is I for Incomplete.</p>
                </td>
              </tr>
            </tbody>
          </table>
5. Click **Save**.
6. Repeat the previous three steps to create the templates in the following table.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d274998e127">
                  <p style="margin-bottom:0;">Email Template Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d274998e132">
                  <p style="margin-bottom:0;">Folder</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d274998e137">
                  <p style="margin-bottom:0;">Subject</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d274998e142">
                  <p style="margin-bottom:0;">HTML Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Email Template Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e127 ">
                  <p style="margin-bottom:0;">PassedWithGradeA</p>
                </td>
                <td data-label="Folder" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e132 ">
                  <p style="margin-bottom:0;">Public Email Templates</p>
                </td>
                <td data-label="Subject" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e137 ">
                  <p style="margin-bottom:0;">Course Complete</p>
                </td>
                <td data-label="HTML Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e142 ">
                  <p style="margin-bottom:0;">Congratulations! You passed with an A!</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Email Template Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e127 ">
                  <p style="margin-bottom:0;">PassedWithGradeB</p>
                </td>
                <td data-label="Folder" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e132 ">
                  <p style="margin-bottom:0;">Public Email Templates</p>
                </td>
                <td data-label="Subject" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e137 ">
                  <p style="margin-bottom:0;">Course Complete</p>
                </td>
                <td data-label="HTML Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e142 ">
                  <p style="margin-bottom:0;">Congratulations! You passed with a B!</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Email Template Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e127 ">
                  <p style="margin-bottom:0;">PassedWithGradeC</p>
                </td>
                <td data-label="Folder" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e132 ">
                  <p style="margin-bottom:0;">Public Email Templates</p>
                </td>
                <td data-label="Subject" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e137 ">
                  <p style="margin-bottom:0;">Course Complete</p>
                </td>
                <td data-label="HTML Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e142 ">
                  <p style="margin-bottom:0;">Congratulations! You passed with a C.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Email Template Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e127 ">
                  <p style="margin-bottom:0;">PassedWithGradeD</p>
                </td>
                <td data-label="Folder" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e132 ">
                  <p style="margin-bottom:0;">Public Email Templates</p>
                </td>
                <td data-label="Subject" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e137 ">
                  <p style="margin-bottom:0;">Course Complete</p>
                </td>
                <td data-label="HTML Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d274998e142 ">
                  <p style="margin-bottom:0;">Congratulations! You passed with a D.</p>
                </td>
              </tr>
            </tbody>
          </table>

[State Actions vs. State Rule Actions](https://help.salesforce.com/s/articleView?id=ind.os_state_actions_vsstate_rule_actions_181561.htm&release=264.0.0&type=5 "You can assign Vlocity Actions to States, State Rules, or both. There are several considerations for deciding.")