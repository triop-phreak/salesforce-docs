---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68226cbe5ccab0e9038df0f8483cc1f212d473cc629eef4cee33e5e6f5b97c04
title: Take a Representative Path
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_take_a_representative_path_181922.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_take_a_representative_path_181922.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a966defb4acd19df34d03c9973f6606078f6d04ce03782e7106e9b14c244083d
description: If a State Model has no alternate states and no transitions with multiple independent rules, you can test it in one pass. For most State Models, you need multiple passes along multiple paths to test all states, rules, and actions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Take a Representative Path

If a State Model has no alternate states and no transitions with multiple independent rules, you can test it in one pass. For most State Models, you need multiple passes along multiple paths to test all states, rules, and actions.

To take a representative path through the Report Card State Model:

1. In Lightning Experience, click the App Launcher ![App Launcher Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_applauncher.jpg).
2. Type report in the Search field and select **Report Cards**.
3. Click **New**.
4. Specify a **Report Card Name**. This can include the name of the Contact that has your email.
5. Verify that the following settings have the listed values:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52010e63">
                  <p style="margin-bottom:0;">Setting</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52010e68">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d52010e63 ">
                  <p style="margin-bottom:0;">State</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d52010e68 ">
                  <p style="margin-bottom:0;">Enrolled</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d52010e63 ">
                  <p style="margin-bottom:0;">Type</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d52010e68 ">
                  <p style="margin-bottom:0;">Student</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d52010e63 ">
                  <p style="margin-bottom:0;">Grade</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d52010e68 ">
                  <p style="margin-bottom:0;">I</p>
                </td>
              </tr>
            </tbody>
          </table>
6. From the **Graded Contact** drop-down list, select the Contact that has your email.
7. Click **Save**.
8. Verify that **Enrolled** is the initial state.
    
    ![Report card in the Enrolled state.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/reportcardenrolled.png)
    
    Note that states in the "happy path" are displayed in the main flow. Alternate states are available as dropdown options because transitions to them are explicitly defined.
9. Click the **Completed** state. Because the Grade value is still `I`, the State Model should transition to **Incomplete**.
    
    ![Incomplete report card.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/reportcardincomplete.png)
10. Check your email. You should see an email titled **Course Incomplete**.
11. Click the Edit icon for the Grade field and change its value to `A`.
12. Click the **Completed** state again. The State Model should transition to **Completed**.
    
    ![Completed report card.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/reportcardcompleted.png)
13. Click the **Passed** state. The State Model should transition to **Passed**.
    
    ![Passed report card.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/reportcardpassed.png)
14. Check your email. You should see an email titled **Course Completed**. The body of the email should list A as the grade.
15. Click **Delete** so you can recreate the Report Card and make another test pass using another path through the State Model.

[Other Paths to Take](https://help.salesforce.com/s/articleView?id=ind.os_other_paths_to_take_182024.htm&release=264.0.0&type=5 "To perform other tests, change something, run the State Model again, and see if the results are what you expect. Here are some suggested changes and the expected results.")