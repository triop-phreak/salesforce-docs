---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ec5a22e00fb03ca0e1e0cca25b71ffce12f2bc30b260a7158735ca00d2f2c14
title: Download Advertising Sales Management Static Resource Files for Summer '26
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_migrate_deploy_summer_26_download.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_deploy_summer_26_download.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67be574bc19e9b65e8073552ab07966b3dfad1097dd40cc4b105d1e88919944b
description: Download and reorganize the static resource files into folders before you use IDX Workbench to deploy the Advertising Sales Management components to your target org.
products:
  - Media
release: "264"
---
# Download Advertising Sales Management Static Resource Files for Summer '26

Download and reorganize the static resource files into folders before you use IDX Workbench to deploy the Advertising Sales Management components to your target org.

Advertising Sales Management components are built using the capabilities of either Omnistudio for Managed Packages or Omnistudio. Depending on whether you use Omnistudio for Managed Packages or Omnistudio, you must download either of the relevant static resource files:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18589e45">Omnistudio Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18589e48">Resource Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18589e51">Static Resource File</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Omnistudio Type" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d18589e45 ">Omnistudio for Managed Packages</td>

            <td data-label="Resource Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18589e48 ">Flexcards</td>

            <td data-label="Static Resource File" class="slds-cell-wrap" style="vertical-align:top;" headers="d18589e51 ">Media_ASM_Cards</td>

          </tr>
          <tr class="">
            <td data-label="Resource Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18589e48 ">Data mappers</td>

            <td data-label="Static Resource File" class="slds-cell-wrap" style="vertical-align:top;" headers="d18589e51 ">Media_ASM_DataRaptors</td>

          </tr>
          <tr class="">
            <td data-label="Resource Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18589e48 ">Data packs</td>

            <td data-label="Static Resource File" class="slds-cell-wrap" style="vertical-align:top;" headers="d18589e51 ">
              <ul>
                <li>Media_ASM_Datapacks</li>

                <li>Media_ASM_sfdx_datapacks</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Omnistudio Type" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d18589e45 ">Omnistudio</td>

            <td data-label="Resource Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18589e48 ">Flexcards</td>

            <td data-label="Static Resource File" class="slds-cell-wrap" style="vertical-align:top;" headers="d18589e51 ">Media_ASM_OS_Core_RT_Cards</td>

          </tr>
          <tr class="">
            <td data-label="Resource Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18589e48 ">Data mappers</td>

            <td data-label="Static Resource File" class="slds-cell-wrap" style="vertical-align:top;" headers="d18589e51 ">Media_ASM_OS_Core_RT_DataRaptors</td>

          </tr>
          <tr class="">
            <td data-label="Resource Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18589e48 ">Data packs</td>

            <td data-label="Static Resource File" class="slds-cell-wrap" style="vertical-align:top;" headers="d18589e51 ">
              <ul>
                <li>Media_ASM_OS_Core_RT_Datapacks</li>

                <li>Media_ASM_OS_Core_RT_sfdx_datapacks</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

To learn about the differences between Omnistudio and Omnistudio for Managed Packages, see [Differences Between Omnistudio and Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_differences_between_omnistudio_and_omnistudio_for_vlocity.htm&language=en_US).

1. From **Setup**, in the Quick Find box, enter Static Resources and select it.
2. Click either **Media\_ASM\_Cards** or **Media\_ASM\_OS\_Core\_RT\_Cards** static resource file and click **View File** to download the file.
3. Similarly, download the other files that you require based on whether you use Omnistudio or Omnistudio for Managed Packages.
4. In your local system, create a folder named IDx Workbench, and create a child folder named vlocity.
5. Extract the contents of the ZIP files that you've downloaded to the vlocity folder under IDX\_Workbench.
6. In the IDX\_Workbench folder, create a file named sfdx-project.json, and copy this code in the file.
    
    ```
    {
    
        "packageDirectories": [
            {
                "path": "salesforce_sfdx",
                "default": true
            }
        ],
        "namespace": "",
        "sfdcLoginUrl": "https://login.salesforce.com",
        "sourceApiVersion": "65.0"
    }
    ```
    
    The folder structure in your local system should look like this.
    
    ![Screenshot showing static resource folder structure in local system](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/resources/images/media_asm_static_resources_file_structure.png)