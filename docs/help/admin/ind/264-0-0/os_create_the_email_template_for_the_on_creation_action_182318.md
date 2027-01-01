---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22975f4fdd8540adebfc27890675b4a54778e2830325e43c84cf4ba8aa199b1d
title: Create the Email Template for the On Creation Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_create_the_email_template_for_the_on_creation_action_182318.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_create_the_email_template_for_the_on_creation_action_182318.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53305efba23e741f4db8c48df33755695ed1220a1abc185dff2cbe9bfab71625
description: The On Creation Action uses its own Email Template.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create the Email Template for the On Creation Action

The On Creation Action uses its own Email Template.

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d285947e52">
                  <p style="margin-bottom:0;">Setting</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d285947e57">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d285947e52 ">
                  <p style="margin-bottom:0;">Email Template Name</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d285947e57 ">
                  <p style="margin-bottom:0;">CourseStarted</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d285947e52 ">
                  <p style="margin-bottom:0;">Folder</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d285947e57 ">
                  <p style="margin-bottom:0;">Public Email Templates</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d285947e52 ">
                  <p style="margin-bottom:0;">Subject</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d285947e57 ">
                  <p style="margin-bottom:0;">Course Started</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d285947e52 ">
                  <p style="margin-bottom:0;">HTML Value</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d285947e57 ">
                  <p style="margin-bottom:0;">Congratulations! You are enrolled in the course.</p>
                </td>
              </tr>
            </tbody>
          </table>
5. Click **Save**.

[Create the Vlocity Action for the On Creation Action](https://help.salesforce.com/s/articleView?id=ind.os_create_the_vlocity_action_for_the_on_creation_action_182377.htm&release=264.0.0&type=5 "The Vlocity Action connects the trigger and the Email Template.")