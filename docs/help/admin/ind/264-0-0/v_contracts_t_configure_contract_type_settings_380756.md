---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f3a1950e84c1cea89ab712579f40a91c4425e90eb016c16bfcab9feabcccb0e
title: Configure Contract Type Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_configure_contract_type_settings_380756.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_configure_contract_type_settings_380756.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cde7f715dd65eebdd7b7fde36158aee674eda74978ecacfc326a23b5b1c7327f
description: You must change the setup value to Yes for certain contract type settings for reconciling Microsoft Word documents from Microsoft DOCX Word templates.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Configure Contract Type Settings

You must change the setup value to **Yes** for certain contract type settings for reconciling Microsoft Word documents from Microsoft DOCX Word templates.

1. Using the App Launcher, open **Contract Types**.
2. Click **Default**.
3. Click **Edit** next to the following settings and set the Setup Value to **Yes**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46818e70">
                  <p style="margin-bottom:0;">Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46818e76">
                  <p style="margin-bottom:0;">Default</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46818e82">
                  <p style="margin-bottom:0;">Purpose</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d46818e70 ">
                  <p style="margin-bottom:0;">CreateDocumentSectionsforDocxTemplates</p>
                </td>

                <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d46818e76 ">
                  <p style="margin-bottom:0;">No</p>
                </td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d46818e82 ">
                  <p style="margin-bottom:0;">Creates contract section. Reconcile Word Doc button, View
                    Tracked Sections and View Reconciliations Details are made
                    available</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d46818e70 ">
                  <p style="margin-bottom:0;">IncludeWordTrackChangesinReconciliation</p>
                </td>

                <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d46818e76 ">
                  <p style="margin-bottom:0;">No</p>
                </td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d46818e82 ">
                  <p style="margin-bottom:0;">Displays the changes from the uploaded document in View
                    Reconciliation Details.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d46818e70 ">
                  <p style="margin-bottom:0;">IncludeWordTrackChangesinSectionContent</p>
                </td>

                <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d46818e76 ">
                  <p style="margin-bottom:0;">No</p>
                </td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d46818e82 ">
                  <p style="margin-bottom:0;">Displays the changes from the uploaded document in View
                    Tracked Sections and Compare Versions</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Optional: If you want to change the color of the changed text, you can edit the **WordTrackChangesDisplayColor** setup value.
    
    The default setup value is **#00FF00**, which is the hex color definition of blue.