---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eea0ccc85de33810ee553dbbe44fd8017e7c88c1633c6ae8b5a721306c1b28a1
title: Schedule a Batch Job For Batch Processing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_disease_surveillance_schedule_batch_job_doc_processing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_schedule_batch_job_doc_processing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cb016cd8c500729360ecfaeff7eaa9c204c193dd5eee4e8f132dc38a13264e3
description: To automatically process the PDF documents uploaded into your designated folder, schedule the DocumentAI.BatchProcessor Apex class. After the documents are processed, the extracted output becomes available in the Document Extraction Request object.
products:
  - Health
release: "264"
---
# Schedule a Batch Job For Batch Processing

To automatically process the PDF documents uploaded into your designated folder, schedule the DocumentAI.BatchProcessor Apex class. After the documents are processed, the extracted output becomes available in the Document Extraction Request object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud with the Agentforce for Health Cloud license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d198259e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d198259e68 ">To define, edit, delete, set security, and set version settings for Apex
              classes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d198259e68 ">Author Apex</td>

          </tr>
        </tbody>
      </table>

Use this automation to extract uploaded documents at regular intervals without manual intervention.

If you schedule this job through the Salesforce UI, it can be scheduled only at an hourly interval. To run the job more frequently, schedule it from the Developer Console by using multiple schedulers offset at 15-minute intervals so that the batch runs four times per hour, for example, at 00, 15, 30, and 45 minutes. Choose to run it less frequently if your workload doesn't require constant extraction.

Each run processes up to 60 documents. Files beyond 60 wait for a later run. For example, 200 files need at least four runs. The four 15-minute schedules below can process up to 240 documents an hour. Two hourly jobs can process up to 120 documents an hour.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Each batch run consumes Flex Credits and Data Cloud credits.

Document extraction uses Intelligent Document Processing. For file size, page, and API limits, see [Document AI Guidelines and Limits](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&type=5&language=en_US).

1. From the User Menu, select **Developer Console**.
    
    The Force.com Developer Console window opens.
2. From the Debug menu, select **Open Execute Anonymous Window**.
    
    The Enter Apex Code window opens.
3. Paste this code.
    
    ```
    DocumentAI.BatchProcessor doc = new DocumentAI.BatchProcessor();
    System.schedule('Batch Lab Reports Process 0', '0 0 * * * ?', doc);
    System.schedule('Batch Lab Reports Process 1', '0 15 * * * ?', doc);
    System.schedule('Batch Lab Reports Process 2', '0 30 * * * ?', doc);
    System.schedule('Batch Lab Reports Process 3', '0 45 * * * ?', doc);
    ```
    
    The four schedules together make sure that the job runs every 15 minutes.
4. Select the code statement.
5. Click **Execute Highlighted**.
6. Close the Developer Console.