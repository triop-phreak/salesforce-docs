---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3803df0deef666a741e52253eb2987165087d86cf4b75ba25efdaa28f9b31af2
title: Configure the Layout of the Project Custom Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_the_layout_of_the_project_custom_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_the_layout_of_the_project_custom_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf114042ec12097c10244b932dec526368ee8a164a5c6d95f77ef83111ccf0fa
description: You must make the field information for Projects visible for the Project object.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure the Layout of the Project Custom Object

You must make the field information for Projects visible for the Project object.

1. From Setup, open **Object Manager**.
2. Click **Project** to open the object, and then click **Page Layouts**.
3. In the Page Layouts table, click **Project Layout**.
4. Drag the fields from the **Fields** list onto the Information and System Information sections of the layout as shown.
    
    ![The Fields palette in the Project page layout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_projects_setup_layout.png)
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225369e83">
                  <p style="margin-bottom:0;">Project Fields for Information</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225369e89">
                  <p style="margin-bottom:0;">Project Fields for System Information</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Project Fields for Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d225369e83 ">
                  <ul>
                    <li>
                      <p>Project Name</p>
                    </li>

                    <li>
                      <p>Description</p>
                    </li>

                    <li>
                      <p>Default</p>
                    </li>

                    <li>
                      <p>Original Created Date</p>
                    </li>

                    <li>
                      <p>Original Last Modified Date</p>
                    </li>

                    <li>
                      <p>Status</p>
                    </li>

                    <li>
                      <p>Active</p>
                    </li>

                    <li>
                      <p>Project Owner</p>
                    </li>

                    <li>
                      <p>Creator</p>
                    </li>

                    <li>
                      <p>Last Modifier</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Project Fields for System Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d225369e89 ">
                  <ul>
                    <li>
                      <p>Created By</p>
                    </li>

                    <li>
                      <p>Last Modified By</p>
                    </li>

                    <li>
                      <p>Record Type</p>
                    </li>

                    <li>
                      <p>Global Key</p>
                    </li>

                    <li>
                      <p>Owner</p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
5. Click **Save**.