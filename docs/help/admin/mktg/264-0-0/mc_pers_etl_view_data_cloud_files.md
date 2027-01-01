---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8eddc15e36a718422735ec3c59a3fbddafe923507cb98fd4121965471f038d0c
title: View Data Cloud Activation ETL Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_etl_view_data_cloud_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_view_data_cloud_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58cb58afe06fecda98299597fca8a689c0f9ff02734ad3c87b1c506ab9477043
description: For Marketing Cloud Personalization accounts with Salesforce CDP Activations in Data 360, you can review processed Data 360 activation feed files after activations begin transferring data. Data 360 files are retained for 30 days.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# View Data Cloud Activation ETL Files

For Marketing Cloud Personalization accounts with Salesforce CDP Activations in Data 360, you can review processed Data 360 activation feed files after activations begin transferring data. Data 360 files are retained for 30 days.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62847e37">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62847e37 ">To view Data 360 files:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62847e37 ">A role with Administrator permissions or Feed roll permissions</td>

          </tr>
        </tbody>
      </table>

When viewing archived Data 360 files, keep these considerations in mind:

- You can perform the archive operation from the metadata directory only. Performing this operation from the payload directory isn't supported.
- After a control file is archived, the system can no longer locate the corresponding file in the payload directory. The file in the payload directory is removed by the retention policy. See [Archive and Restore Files](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_archive_and_restore_files.htm&language=en_US) for information on how to archive files.

To view Data 360 files:

1. From the main navigation, select **Feeds** | **Data Cloud Files.**
2. Click the folder that you want to view. Files are in alphabetical, not chronological, order.
    
    All folders are located under the top-level Salesforce-Genie-Activation/ directory in Data 360.
    
     
    | Folder | Description |
    | --- | --- |
    | Metadata | Used as the control directory. The job system uses this folder to access and read file metadata, and locate the corresponding payload file for processing. The existence of files in the metadata folder directs the job system to the payload folder to pick up files for processing. |
    | Payload | Contains the data payload files delivered by Data 360 activations. JSON files in the metadata directory point to their corresponding payload files in this directory. |
    | Processing | Contains files that are in the middle of importing, which can take a variable amount of time based on the size of the file. |
    | Processed | Contains files that have completed the import process. |
    | Failed | Contains files that failed to load as the result of a system error, such as missing headers, an incorrect file type, or a canceled running job. |
    | Archived | Contains archived files. Restoring archived Data 360 files isn't supported. To re-initiate a Data 360 activation ETL, resend the activation from Data 360 using the same configuration. |