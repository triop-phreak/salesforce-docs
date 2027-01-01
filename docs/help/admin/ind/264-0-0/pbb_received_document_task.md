---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2598554eed4e77ed2af45c0109e769ab438b88700715a992ac8da3d640268ef0
title: View the Import Status of a .CSV File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_received_document_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_received_document_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c25a80efa0c3b821db37e5671685f62b73172226596a7cca75dbdae1ae1ab0a
description: CSV file upload is an asynchronous process. Whenever a user uploads a .csv file, the system creates a Received Document record. By default, the name of the Received Document is same as the name of the file that the user uploaded.
products:
  - Manufacturing
release: "264"
---
# View the Import Status of a .CSV File

CSV file upload is an asynchronous process. Whenever a user uploads a .csv file, the system creates a Received Document record. By default, the name of the Received Document is same as the name of the file that the user uploaded.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107808e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107808e69 ">To view the CSV file import status:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107808e69 ">Program Based Business permission set</td>

          </tr>
        </tbody>
      </table>

To allow asynchronous processing of the received documents, select Session Security Level Required at Login as **None** for the required user profiles. If you select Session Security Level Required at Login as **High Assurance**, only synchronous and UI processing is supported. The processing status won’t change to Processed and the records won’t get created. See this [knowledge article](https://help.salesforce.com/s/articleView?id=000392426&type=1&language=en_US) for details.

1. From the App Launcher, find and select **Received Documents**.
2. To view the upload details, click the received document that has the same name as the uploaded .csv file. If the import process of a .csv file fails with errors, you can view the number of processed records and the error details in the Failed Records File field.
    
    ![Received document record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_received_document_task.png)