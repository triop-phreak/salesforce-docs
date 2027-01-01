---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21eed1d376835854dabce4cb225a7ae8a4c83032884b779b441e38057f659dd0
title: Allow Applicants to Upload Supporting Files and Images
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_task_handle_files_and_images.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_task_handle_files_and_images.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9be16f5945eb376d0dbe68dac18f39701330d78b9b5de8300ca26a68c9f60b7
description: Allow Public Sector constituents to upload supporting documents, such as proof of identity or proof of address, with their applications.
products:
  - Public Sector
release: "264"
---
# Allow Applicants to Upload Supporting Files and Images

Allow Public Sector constituents to upload supporting documents, such as proof of identity or proof of address, with their applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44386e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44386e63 ">To create Omniscript forms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44386e63 ">OmniStudio Admin</td>

          </tr>
        </tbody>
      </table>

To enable constituents to upload supporting files for their applications, include a File or Image input element in your Omniscript form. By default, Omnistudio uploads files and images to Content Documents (Salesforce Files), but you can attach them to parent records, such as business license or benefit applications, if you prefer. Files and images can be up to 2 GB.

1. From the App Launcher, find and select **Omniscripts**.
2. Select an inactive Omniscript from the list view.
3. Add or select a step for uploading supporting documents.
4. In the Build panel, expand the Inputs section and drag a **File** or **Image** element to the step in the canvas.
    
    ![The File upload element on an OmniScript form](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_os_file_upload.png)
5. Specify the element’s properties, including a Name and Field Label.
6. To attach uploaded files to the application, for Content Parent Id, enter the ID of the object associated with the application form. For example, enter the object ID for business license applications. You can also enter a comma-separated list of IDs.
    
    Every Salesforce object has a three-character ID. To determine the ID of an object, open a record and look in the browser’s URL field. After the object name parameter is an 18-character string that represents the record ID. The first three characters of the string are the object ID. For example, the URL `https://[domain]/lightning/r/BusinessLicenseApplication/0f0RN000000004IYAQ/view` shows that the object ID for business license applications is 0f0.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note

Experience Cloud site guest users need permission to upload files and images. From Setup, in the Quick Find box, search for Salesforce Files and then select **General Settings**. Click **Edit**, select **Allow site guest users to upload files**, and save your change.

#### See Also

- [Upload Files and Images in Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_upload_files_and_images_in_omniscripts_23397.htm&type=5&language=en_US)
- [File Visibility and Sharing in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=experience.networks_files_visibility_and_sharing.htm&type=5&language=en_US)