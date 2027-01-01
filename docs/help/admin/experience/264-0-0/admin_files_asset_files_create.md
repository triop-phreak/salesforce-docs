---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30a0fee9324ffd94981f8cd17a66fe14021b26dc599bbcdf0532d2847621de20
title: Create a New Asset File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/admin_files_asset_files_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.admin_files_asset_files_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1181e88a0be2c196e4cc6fb3d2224bec1e7c190e9cf9920d2fd0b1d7025c59cf
description: Create an asset file from the Asset Library in Files home.
products:
  - Experiences
release: "264"
---
# Create a New Asset File

Create an asset file from the Asset Library in Files home.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Salesforce admins and community managers have access to the Asset Library by default. Standard users who are members of the Asset Library can also create asset files.

1. From Files home, go to **Libraries** | **Asset Library**.
2. Click **Upload Asset File**. The file selector opens to let you upload a new file or select an existing file to make into an asset.
3. After you select a file, a dialog window displays these fields:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:32.57328990228013%">
              <col style="width:67.42671009771986%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33418e114">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33418e117">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33418e114 ">
                  <samp class="parmname">Asset File Name</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33418e117 ">On this screen, this field displays the API Name. After you click
                  <strong class="uicontrol">Save</strong>, this field displays the name of the file that you
                  uploaded.
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33418e114 ">
                  <samp class="parmname">API Name </samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33418e117 ">
                  <p>The unique name of the asset file in the API, also known as the developer name.
                  </p>
                  <p style="margin-bottom:0;">If you edit the API name, be sure to follow the DeveloperName requirements described
                    in the <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentasset.htm" target="_blank">ContentAsset</a> object reference.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33418e114 ">
                  <samp class="parmname">Let guest users see this asset file on public and login
                    pages</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33418e117 ">Select this option to make the asset file visible to guest users on public and login
                  pages. When this option is checked, unauthenticated guest users can see logos and other
                  images on your login page and other public pages.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33418e114 ">
                  <samp class="parmname">Make asset file available to Salesforce org users</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33418e117 ">Select this option to make this asset file accessible to all internal employees.
                  Leave it unchecked if you prefer to restrict access to asset files. </td>

              </tr>
            </tbody>
          </table>
4. Click **Save**. Your asset file is saved to the Asset Library and displays an Asset File label.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note To see and edit your asset files in Setup, enter Asset Files into the Quick Find box.

#### See Also

- [View and Edit Asset Files](https://help.salesforce.com/s/articleView?id=experience.files_asset_files_edit_view.htm&release=264.0.0&type=5 "You can view asset files in the Asset Files library in Files home, and view and edit asset files in Setup.")