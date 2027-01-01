---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10c8061b8354d1a501b9cc91f0dcfa7b8611e5ba9b068867e815d07b013d7262
title: Manage Custom Fonts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_manage_custom_fonts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_manage_custom_fonts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a734f7d4c9592cba00052a8368cd201f56c8f77c5264e386000bc32ac944d83
description: Align your documents with your organization’s branding by using custom fonts to maintain a consistent appearance across your generated documents. Upload, organize, and sync fonts in the custom font library across Hyperforce servers to make sure they’re available during document generation.
products:
  - Salesforce Document Generation
release: "264"
---
# Manage Custom Fonts

Align your documents with your organization’s branding by using custom fonts to maintain a consistent appearance across your generated documents. Upload, organize, and sync fonts in the custom font library across Hyperforce servers to make sure they’re available during document generation.

- **[Guidelines for Using Custom Fonts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_manage_custom_fonts.htm&release=264.0.0&type=5)**  
    Follow these guidelines when working with custom fonts.
- **[Create a Custom Font Library](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_manage_custom_fonts.htm&release=264.0.0&type=5)**  
    Set up a custom font library to store and organize your organization’s branding fonts. Use the library to upload and manage fonts that you need for your documents.
- **[Add Custom Fonts to the Library](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_manage_custom_fonts.htm&release=264.0.0&type=5)**  
    Upload supported custom font files to the library for use in document generation. The library accepts font files with extensions such as .ttf and .otf.
- **[Sync Custom Fonts Across Orgs](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_manage_custom_fonts.htm&release=264.0.0&type=5)**  
    Sync custom fonts across Hyperforce servers to make them available for document generation. Hyperforce uses a distributed cloud architecture to handle tasks such as document generation, ensuring high-performance, scalability, and system reliability.

## Guidelines for Using Custom Fonts

Follow these guidelines when working with custom fonts.

- You can download extended font files from [Salesforce Industries Process Library](https://github.com/salesforce-misc/Salesforce-Contracts/tree/main/contract-lifecycle-management/fonts).
- Document Generation 2.0 doesn't offer the default Microsoft fonts. To use Microsoft fonts, download these fonts, upload them to the custom fonts library, and sync to make them available for document generation.
- Make sure not to use the same custom font with different file extensions, like OTF and TTF, in the Docgen Custom Fonts Library, as this can cause problems during document generation.
- Use a unique name for each font file, including all folders in the custom Fonts Library. If duplicate file names are uploaded, only one file will be available for synchronization to the servers.
- The custom fonts library supports up to three levels of subfolders, but the folder structure isn't maintained on the server during sync.
- By default, the individual file size limit is 5 MB and font library size is 50 MB. To increase these limits, contact your Salesforce representative. The total size of the Docgen Custom Fonts Library must not exceed 100 MB.

## Create a Custom Font Library

Set up a custom font library to store and organize your organization’s branding fonts. Use the library to upload and manage fonts that you need for your documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4992e185">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4992e185 ">To create a custom fonts library and manage members:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4992e185 ">System Admin</td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Files**.
2. Click **Libraries**, and then click **New Library**.
3. Enter the name as Docgen Custom Fonts Library.
4. Save your changes.
5. Open **Docgen Custom Fonts Library**, and click **Manage Members**.
6. From the Add Members dropdown, select **People**.
7. Enter Platform Integration User in the search and set the access level to **Viewer**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)
    
    Note If you don't add the Platform Integration User, the fonts go out of sync after 3 to 4 days.
8. Click **Add**.
9. From Setup, enter Salesforce Files in the Quick Find box, and then select **General Settings**.
10. Select **Libraries in Salesforce Files**, if this option is available.
    
    If this option isn’t available in your org, skip this step.
11. Save your changes.

## Add Custom Fonts to the Library

Upload supported custom font files to the library for use in document generation. The library accepts font files with extensions such as .ttf and .otf.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4992e393">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4992e393 ">To add custom fonts to the library:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4992e393 ">System Admin</td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Files**.
2. Click **Libraries** and select **Docgen Custom Fonts Library**.
3. Click **Add Files**.
4. Select **Upload Files** and choose your custom font files (.ttf, .otf).
5. Click **Add**.

## Sync Custom Fonts Across Orgs

Sync custom fonts across Hyperforce servers to make them available for document generation. Hyperforce uses a distributed cloud architecture to handle tasks such as document generation, ensuring high-performance, scalability, and system reliability.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4992e532">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4992e532 ">To sync custom fonts:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4992e532 ">System Admin</td>

              </tr>
            </tbody>
          </table>

Prerequisites: Make sure that each custom font file and the total size of the Docgen Custom Fonts Library are within the defined size limits. By default, the individual file size limit is 5 MB, and the total library size is 50 MB. To increase either the individual file size limit or the library size, contact your Salesforce representative. The maximum total size for the Docgen Custom Fonts Library is 100 MB.

1. In Setup, in the Quick find box, enter Document Generation, and then select **Custom Fonts Configuration**.
2. To sync all font updates, additions, or deletions and ensure they're available for document generation, click **Sync**.
    
    Whenever you add or delete custom fonts from the Docgen Custom Fonts Library, make sure you sync fonts. To make sure all fonts are fully synced before you generate a document, wait for the Sync Fonts button to become available again. If the custom fonts aren’t applied in the generated document or an error occurs, sync the fonts again to resolve the issue.