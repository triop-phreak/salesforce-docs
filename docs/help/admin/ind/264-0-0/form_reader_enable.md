---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa2d59b91ac1673887966060c0103a5831fdc759ba16191ee80cf68207f726b2
title: Enable Intelligent Form Reader and Configure Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/form_reader_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.form_reader_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e010b7fb1a409a48b53c41171641ed39d958d9f78c99e51a7e01859ea4fbe51
description: Enable Intelligent Form Reader to use optical character recognition for extracting data. Configure the maximum number of pages that can be extracted at a time and the confidence score threshold. Enable Amazon Textract Analyze ID to extract information from identity documents.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable Intelligent Form Reader and Configure Settings

Enable Intelligent Form Reader to use optical character recognition for extracting data. Configure the maximum number of pages that can be extracted at a time and the confidence score threshold. Enable Amazon Textract Analyze ID to extract information from identity documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Financial Services Cloud, Health Cloud, and Public Sector Solutions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Intelligent Form Reader is available for an additional cost with the Intelligent Form Reader add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1112e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1112e66 ">To enable Intelligent Form Reader and configure settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1112e66 ">
              <p style="margin-bottom:0;">System Administrator profile</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Turn on Intelligent Form Reader.
    1. From Setup, in the Quick Find box, enter Intelligent Form Reader, and then select **Intelligent Form Reader**.
    2. Turn on **Enable Intelligent Form Reader**.
2. Define the global content extraction settings.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_form_reader-264-0-0-production-enus/e3a66ad3-8063-49f7-aeb0-ccf26da680db/images/icon_note.png)
    
    Note The Maximum Pages field and the Confidence Score Threshold field of the global content extraction settings are available only in Health Cloud.
    
    1. In the Global Content Extraction Settings section, click **Edit Settings**.
    2. Enter the maximum number of consecutive pages from the first page of a document that you want to send for content extraction at a time.
        
        The default value for Maximum Pages is 5. If a user selects pages that are already scanned, the pages aren’t counted against the limit.
    3. To indicate the reliability of data in a document, enter a number from 0 to 100 as the confidence score threshold. You can enter up to two decimal places.
        
        When users create a record, fields that score below the threshold are highlighted.
    4. To extract information from identity documents, enable Amazon Textract Analyze ID.
        
        The AnalyzeID API is used to extract information from identity documents.
    5. To extract unstructured information from the documents, enable Amazon Textract Tables.
        
        The Analyze Document Tables API is used to extract information from the documents.
3. Give users Create, Read, Edit, and Delete permissions to these objects that handle document data.
    
    - Document Checklist Item
    - Location
    - Received Document
    - OCR Document Scan Result
    
    To keep the ownership of related records in sync, define the same user permissions and queue configuration for the Received Document object and the OCR Document Scan Result object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_form_reader-264-0-0-production-enus/e3a66ad3-8063-49f7-aeb0-ccf26da680db/images/icon_note.png)
    
    Note Document Checklist Item permissions are controlled by the parent record.
4. Enable image preview for the documents that users work with.
    1. From Setup, in the Quick Find box, enter Salesforce Files, and then select **General Settings**.
    2. Click **Edit**, and then select **Display alternative file previews**.
    3. Save your changes.