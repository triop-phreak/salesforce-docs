---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10a9ddba1d07a065e8d0db149c323d8a20cdf223b56c89c848a6d0ba9cbd886e
title: Extract Tables for Intelligent Document Reader
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/intelligent_document_reader_extract_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_extract_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0388cfe708d3b8849ecc7c8b7165c2e3aa6f4e35c63649b9a96e38a5942491da
description: Enable Amazon Textract Tables to extract tabular information from the documents.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Extract Tables for Intelligent Document Reader

Enable Amazon Textract Tables to extract tabular information from the documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Manufacturing Cloud, Media Cloud, Net Zero Cloud, Nonprofit Cloud, Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Intelligent Document Reader, which requires the Intelligent Document Reader add-on.">View product and edition availability.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Intelligent Document Reader is available with the Intelligent Document Reader add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3163e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3163e75 ">To edit Intelligent Document Reader settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3163e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_reader-264-0-0-production-enus/bf152ac5-1a84-4bcf-b081-e4f3fd7d07e7/images/icon_note.png)

Note The Maximum Pages and Confidence Score Threshold fields in the global content extraction settings are available only in Health Cloud.

1. Enable Amazon Textract Tables.
    1. From Setup, in the Quick Find box, enter Intelligent Document Reader, and then select **Intelligent Document Reader**.
    2. In the Global Content Extraction Settings section, click **Edit Settings**.
    3. Enter the maximum number of consecutive pages from the first page of a document that you want to send for content extraction at a time.
        
        The default value for Maximum Pages is 5. If a user selects pages that are already scanned, they don’t count against the limit.
    4. Enable **Amazon Textract Tables** to extract information from tables in the document.
        
        When enabled, Amazon Textract Tables extracts information from tables in addition to other enabled Textract APIs (such as Forms and Queries).
2. Create a template that has table information.
    
    1. From Setup, in the Quick Find box, enter Intelligent Document Reader, and then select **Intelligent Document Reader**.
    2. Click **New Template**.
    3. Enter a name and an API name for the template.
        
        The API name is automatically generated based on the template name and can be customized. Ensure that each template has a unique API name.
    4. Select the document type that you want to associate with the document.
        
        To extract information from identity documents, select a document type that has the Identity Document form type.
    5. Click **Upload File**.
    6. Click **Continue**.
        
        Enabling Amazon Textract Tables creates separate tabs for forms and tables, helping you analyze different document structures effectively. Each extracted table gets a sequential label (Table 1, Table 2, and so forth) for easy identification.
    7. Select a target object from the Target Object dropdown.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_reader-264-0-0-production-enus/bf152ac5-1a84-4bcf-b081-e4f3fd7d07e7/images/icon_tip.png)
        
        Tip
        
        - You can map document fields to fields of multiple objects by changing the target object.
        - The list of objects visible to users depends on their access level. To view the required objects, ensure users have appropriate permissions.
    8. Optionally, select a record type of the target object from the Object Record Type dropdown.
        
        The Default record type is selected by default. The Default record type corresponds to the Master record type that's used when a record has no custom record type associated with it.
    9. Select a target object field or a target object’s record type field in the Target Object Fields column for the required document fields.
        
        As the table data is mapped at the column level, you must establish a connection between each extracted table column and a corresponding field in the target object.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_reader-264-0-0-production-enus/bf152ac5-1a84-4bcf-b081-e4f3fd7d07e7/images/icon_tip.png)
        
        Tip
        
        - Use Amazon Textract queries when incoming documents contain duplicate or conflicting fields. By using Amazon Textract queries, you can create different aliases and queries for each set of data and decide where to place them. For example, if a document contains the phone numbers of your users and the service provider, you can create two separate aliases and queries and then use the aliases to map the required fields.
        - During document transformation, Amazon Textract queries use the table and page numbers specified in the template to identify specific tables (along with rows within them), ensuring accurate mapping of extracted data to the corresponding fields.
    10. Add all the missing document fields and map all the required document fields to the target object fields or the target object record type fields,
    11. Save your changes, and then click **Activate** to activate the template.
    
    You can also map a few document fields and save the mapped fields with unmapped document fields.
3. Transform documents that have tables.
    1. Access the Transform Document page, which includes Forms and Tables tabs.
    2. On the Forms tab, select the pages containing the required data. You can either select all pages or select **Custom** to specify particular pages.
    3. On the Tables tab, you can select one page at a time.
        
        You receive a confirmation prompt on clicking the Tables tab, as leaving the page removes any unsaved data in the Forms tab.
    4. To save the table information, select the object. Ensure that the object is the same as the selection made while creating the template.
    5. Review the document and the mapped information, navigating between records as needed.
    6. To exclude rows that you don’t need to save, select **Skip record**.
    7. To move to the next record, click **Continue**.
        
        If any mandatory fields are left blank, the user gets an error message. Ensure to resolve any mandatory field errors before proceeding.
    8. Save your changes after resolving all the errors. Each table row creates a record in the selected object. Skipping a row in the table isn’t currently possible.
        
        Document Checklist Items are automatically generated for each record. Reviewing any Document Checklist item highlights the corresponding row from which the record was created.