---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 802a11743fb065476c02c0949c7323e48c52c634c1ed3ac68e6dc33e2a55424a
title: View ETL Files on the SFTP Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_etl_files_view_on_sftp_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_files_view_on_sftp_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32e347bc5f036c27691828d18c0e2be497036a6396680b3ed1b003d6932c53ec
description: Review processed ETL files after creating SFTP accounts and beginning data transfer. Personalization deletes files after 60 days.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# View ETL Files on the SFTP Site

Review processed ETL files after creating SFTP accounts and beginning data transfer. Personalization deletes files after 60 days.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89639e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89639e38 ">To view ETL files on the SFTP site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89639e38 ">A role with Administrator permissions or Feed roll permissions</td>

          </tr>
        </tbody>
      </table>

You must have these IP addresses open:

- 3.220.105.107 port 22
- 54.87.171.233 port 22
- 54.161.29.212 port 22

1. From the main navigation, select **Feeds** | **SFTP Files.**
2. Click the folder that you want to view. Files are in alphabetical, not chronological, order.
    
     
    | Folder | Description |
    | --- | --- |
    | Failed | Contains files that failed to load as the result of a system error, such as missing headers or an incorrect file type. |
    | Inbound | The first destination for FTP files. |
    | Outbound | Contains SFTP files exported from Personalization. Premium edition only. |
    | Processed | Contains files that have completed the import process. |
    | Processing | Contains files that are in the middle of importing, which can take a variable amount of time based on the size of the file. |
    | Testing | Contains files that are ready for review and testing before committing any changes. |
    | Archived | Contains archived files. You can restore archived SFTP files to the source folder at any time. |