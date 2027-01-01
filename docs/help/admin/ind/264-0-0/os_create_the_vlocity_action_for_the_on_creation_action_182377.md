---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fd465150ac04d827c5fa239c34259e66a387fca1a8d48630122aa40f7f3430f
title: Create the Vlocity Action for the On Creation Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_create_the_vlocity_action_for_the_on_creation_action_182377.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_create_the_vlocity_action_for_the_on_creation_action_182377.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbbff6226b27a6f7eed688241cfcb3c80306a9acfb23c2719fb2ff1ca9de732a
description: The Vlocity Action connects the trigger and the Email Template.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create the Vlocity Action for the On Creation Action

The Vlocity Action connects the trigger and the Email Template.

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d321324e64">
                  <p style="margin-bottom:0;">Setting</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d321324e69">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d321324e64 ">
                  <p style="margin-bottom:0;">Vlocity Actions Name</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d321324e69 ">
                  <p style="margin-bottom:0;">Notify of Enrollment</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d321324e64 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d321324e69 ">
                  <p style="margin-bottom:0;">(checked)</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d321324e64 ">
                  <p style="margin-bottom:0;">Display Label</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d321324e69 ">
                  <p style="margin-bottom:0;">Notify of Enrollment</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d321324e64 ">
                  <p style="margin-bottom:0;">State Model</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d321324e69 ">
                  <p style="margin-bottom:0;">Report Card State Model</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d321324e64 ">
                  <p style="margin-bottom:0;">Invocation Class Name</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d321324e69 ">
                  <p style="margin-bottom:0;">ReportCardEmail</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d321324e64 ">
                  <p style="margin-bottom:0;">Invocation Method Name</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d321324e69 ">
                  <p style="margin-bottom:0;">notifyContact</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d321324e64 ">
                  <p style="margin-bottom:0;">Invocation Method Input</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d321324e69 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">{ "emailTemplateName":"CourseStarted" }</code></pre>
                </td>
              </tr>
            </tbody>
          </table>
6. Click **Save**.

[Add the On Creation Action](https://help.salesforce.com/s/articleView?id=ind.os_add_the_on_creation_action_182456.htm&release=264.0.0&type=5 "The On Creation Action connects the Vlocity Action to the Report Card State Model.")