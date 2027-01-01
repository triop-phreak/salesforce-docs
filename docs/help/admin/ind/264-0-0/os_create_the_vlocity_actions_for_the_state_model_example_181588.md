---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2e17e6888b8b62d775d4cf3738f245c6c22ad61c19873f7762db45f3a9dce98
title: Create the Vlocity Actions for the State Model Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_create_the_vlocity_actions_for_the_state_model_example_181588.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_create_the_vlocity_actions_for_the_state_model_example_181588.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c38bd4ed396d80895b968bfb576b3a393398dde5199a4be169dc4460af37651f
description: The actions in the Report Card State Model invoke a custom class, but you can invoke prebuilt services in your State Model actions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create the Vlocity Actions for the State Model Example

The actions in the Report Card State Model invoke a custom class, but you can invoke prebuilt services in your State Model actions.

For example:

- To send email notifications if your base object is Application\_\_c, use InsVlocityActionService:notifyApplicant.
- To assign any type of base object records to a Queue, use InsVlocityActionService:assignRecordToQueue.

To create the Vlocity Actions for the Report Card State Model:

1. In Lightning Experience, click the App Launcher ![App Launcher Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_applauncher.jpg).
2. Type model in the Search field and select **Vlocity State Models**.
3. Click **Report Card State Model**., then click the **Report Card State Model V1** link.
4. In the Vlocity Actions section of the page, click **New**.
5. Specify the following settings. Leave other settings at their defaults. Note that the **Vlocity State Model Version** field is set for you.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57498e88">
                  <p style="margin-bottom:0;">Setting</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57498e93">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e88 ">
                  <p style="margin-bottom:0;">Vlocity Actions Name</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e93 ">
                  <p style="margin-bottom:0;">Notify of Incomplete</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e88 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e93 ">
                  <p style="margin-bottom:0;">(checked)</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e88 ">
                  <p style="margin-bottom:0;">Display Label</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e93 ">
                  <p style="margin-bottom:0;">Notify of Incomplete</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e88 ">
                  <p style="margin-bottom:0;">State Model</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e93 ">
                  <p style="margin-bottom:0;">Report Card State Model</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e88 ">
                  <p style="margin-bottom:0;">To State</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e93 ">
                  <p style="margin-bottom:0;">Incomplete</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e88 ">
                  <p style="margin-bottom:0;">IsStateDefaultAction</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e93 ">
                  <p style="margin-bottom:0;">(checked)</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e88 ">
                  <p style="margin-bottom:0;">Invocation Class Name</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e93 ">
                  <p style="margin-bottom:0;">ReportCardEmail</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e88 ">
                  <p style="margin-bottom:0;">Invocation Method Name</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e93 ">
                  <p style="margin-bottom:0;">notifyContact</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e88 ">
                  <p style="margin-bottom:0;">Invocation Method Input</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e93 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">{ "emailTemplateName":"CourseIncomplete" }</code></pre>
                </td>
              </tr>
            </tbody>
          </table>
6. Click **Save & New**.
7. Specify the following settings. Leave other settings at their defaults. Note that this action doesn't have **To State** or **IsStateDefaultAction** values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57498e222">
                  <p style="margin-bottom:0;">Setting</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57498e227">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e222 ">
                  <p style="margin-bottom:0;">Vlocity Actions Name</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e227 ">
                  <p style="margin-bottom:0;">Notify of Grade A</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e222 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e227 ">
                  <p style="margin-bottom:0;">(checked)</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e222 ">
                  <p style="margin-bottom:0;">Display Label</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e227 ">
                  <p style="margin-bottom:0;">Notify of Grade A</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e222 ">
                  <p style="margin-bottom:0;">State Model</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e227 ">
                  <p style="margin-bottom:0;">Report Card State Model</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e222 ">
                  <p style="margin-bottom:0;">Invocation Class Name</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e227 ">
                  <p style="margin-bottom:0;">ReportCardEmail</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e222 ">
                  <p style="margin-bottom:0;">Invocation Method Name</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e227 ">
                  <p style="margin-bottom:0;">notifyContact</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e222 ">
                  <p style="margin-bottom:0;">Invocation Method Input</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e227 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">{ "emailTemplateName":"PassedWithGradeA" }</code></pre>
                </td>
              </tr>
            </tbody>
          </table>
8. Click **Save & New**.
9. Repeat the previous three steps to create the following Vlocity Actions. Assign the same values to the **Active**, **State Model**, **Invocation Class Name**, and **Invocation Method Name** settings. Click **Save** after creating the last one.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57498e343">
                  <p>Vlocity Actions Name</p>
                  <p style="margin-bottom:0;">Display Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57498e351">
                  <p style="margin-bottom:0;">Invocation Method Input</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Vlocity Actions Name Display Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e343 ">
                  <p style="margin-bottom:0;">Notify of Grade B</p>
                </td>
                <td data-label="Invocation Method Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e351 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">{ "emailTemplateName":"PassedWithGradeB" }</code></pre>
                </td>
              </tr>
              <tr class="">
                <td data-label="Vlocity Actions Name Display Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e343 ">
                  <p style="margin-bottom:0;">Notify of Grade C</p>
                </td>
                <td data-label="Invocation Method Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e351 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">{ "emailTemplateName":"PassedWithGradeC" }</code></pre>
                </td>
              </tr>
              <tr class="">
                <td data-label="Vlocity Actions Name Display Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e343 ">
                  <p style="margin-bottom:0;">Notify of Grade D</p>
                </td>
                <td data-label="Invocation Method Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d57498e351 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">{ "emailTemplateName":"PassedWithGradeD" }</code></pre>
                </td>
              </tr>
            </tbody>
          </table>
10. Make sure your list of Vlocity Actions looks like this:
    
    ![Vlocity Actions List](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/reportcardactions.png)

[Add Actions to the Grade Rules](https://help.salesforce.com/s/articleView?id=ind.os_add_actions_to_the_grade_rules_181776.htm&release=264.0.0&type=5 "To implement results based on grades, you must add Vlocity Actions to the State Rules for grades.")