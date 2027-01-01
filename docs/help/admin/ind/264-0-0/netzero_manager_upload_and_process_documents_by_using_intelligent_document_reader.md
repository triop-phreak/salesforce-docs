---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a68fc27925b6905cde1b093387c5483798e9409bc9fe9ce99363ed776f9460c
title: Upload Documents with Intelligent Document Reader
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_upload_and_process_documents_by_using_intelligent_document_reader.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_upload_and_process_documents_by_using_intelligent_document_reader.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d9d6a6f0b66444c9fa1d79a0aa46385bf9aeaa6357703a0d5c77a66b2ec167e
description: Upload documents such as your utility bills, and extract their data to create and update Net Zero Cloud object records. Intelligent Document Reader requires an Amazon Web Services (AWS) account to access Amazon Textract to extract the data.
products:
  - Net Zero
release: "264"
---
# Upload Documents with Intelligent Document Reader

Upload documents such as your utility bills, and extract their data to create and update Net Zero Cloud object records. Intelligent Document Reader requires an Amazon Web Services (AWS) account to access Amazon Textract to extract the data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Intelligent Document Reader is available with the Intelligent Document Reader add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45685e75">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45685e75 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45685e75 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Confirm that your admin configured Intelligent Document Reader. See [Set Up Intelligent Document Reader for Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_intelligent_document_reader_for_net_zero_cloud.htm&type=5&language=en_US).

1. [Upload your documents](https://help.salesforce.com/s/articleView?language=en_US&id=sf.document_automation_upload.htm&type=5) to your collection using Received Documents.
2. Select the pages that you need, and [transform the data](https://help.salesforce.com/s/articleView?id=ind.document_automation_transform.htm&type=5&language=en_US) to add the document to an existing or new Salesforce object record, such as Stationary Asset Energy Use.

- **[Net Zero Cloud Objects Supporting Intelligent Document Reader](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_net_zero_cloud_objects_supporting_intelligent_document_reader.htm&release=264.0.0&type=5)**  
    Use Intelligent Document Reader to upload data for Net Zero Cloud objects.