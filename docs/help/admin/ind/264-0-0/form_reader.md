---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b54aa2fe3678c33bd16702333e2ccc36883164505e50bb154f9ec7d8c7225dd3
title: Intelligent Form Reader
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/form_reader.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.form_reader.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83f415ad841284d4836c1e68f055eb6f625d18b4a799c5816f2bd691e7c2a9fe
description: Intelligent Form Reader uses optical character recognition to automatically extract data using Amazon Textract. You can specify the document type that can be associated with the uploaded document, upload the document, and map the document’s fields to the appropriate Salesforce data object’s fields. For example, you can specify that a patient's birth date in a referral form must be stored in the Birthdate field of the patient's Contact record. The extracted information can be used to create or update record fields, or to verify data that's already in the org. For example, you can check a person’s birth date against the birth date in their scanned passport.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Intelligent Form Reader

Intelligent Form Reader uses optical character recognition to automatically extract data using Amazon Textract. You can specify the document type that can be associated with the uploaded document, upload the document, and map the document’s fields to the appropriate Salesforce data object’s fields. For example, you can specify that a patient's birth date in a referral form must be stored in the Birthdate field of the patient's Contact record. The extracted information can be used to create or update record fields, or to verify data that's already in the org. For example, you can check a person’s birth date against the birth date in their scanned passport.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Financial Services Cloud, Health Cloud, and Public Sector Solutions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Intelligent Form Reader is available for an additional cost with the Intelligent Form Reader add-on license.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_form_reader-264-0-0-production-enus/e3a66ad3-8063-49f7-aeb0-ccf26da680db/images/icon_important.png)

Important

- Users can access OCR document scan result records only when you share the related content document record.
- The uploaded document is changed into an image using [File Rendition services](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_files_rendition.htm) and then processed by the [Amazon Textract API](https://aws.amazon.com/textract/) for data extraction. The rendition process and data extraction by the Amazon Textract API are asynchronous. So, extracting data from the uploaded file can take some time. If the data extraction takes longer than 50 seconds, you can retry by uploading the file again.

1. **[Create an AWS Account and Assign Permissions](https://help.salesforce.com/s/articleView?id=ind.form_reader_amazon_account_named_credential.htm&release=264.0.0&type=5)**  
    Create an AWS account for Intelligent Form Reader and assign the required permissions.
2. **[Create an External Credential and a Named Credential for Intelligent Form Reader](https://help.salesforce.com/s/articleView?id=ind.form_reader_create_amazon_account_named_credential.htm&release=264.0.0&type=5)**  
    Create an external credential to authenticate the Amazon Web Services (AWS) account that you want to use for Intelligent Form Reader. Then create a named credential for the external credential.
3. **[Enable Intelligent Form Reader and Configure Settings](https://help.salesforce.com/s/articleView?id=ind.form_reader_enable.htm&release=264.0.0&type=5)**  
    Enable Intelligent Form Reader to use optical character recognition for extracting data. Configure the maximum number of pages that can be extracted at a time and the confidence score threshold. Enable Amazon Textract Analyze ID to extract information from identity documents.
4. **[Create Document Types and Templates](https://help.salesforce.com/s/articleView?id=ind.form_reader_document_types.htm&release=264.0.0&type=5)**  
    Create document types for each type of document that you want to extract information from. For example, if you want to extract information from identity documents, create a document type that can be used for all identity documents. Create a template for each document type. Then, specify the objects and the object record types where you want to store the information extracted from the uploaded documents.
5. **[Map Document Fields to Object and Record Type Fields](https://help.salesforce.com/s/articleView?id=ind.form_reader_fields.htm&release=264.0.0&type=5)**  
    Intelligent Form Reader extracts data from the incoming document and stores them in document fields. Select an object and an associated record type to store the extracted data, and then map document fields to the fields of the selected object and record type.
6. **[Extract Tables for Intelligent Form Reader](https://help.salesforce.com/s/articleView?id=ind.form_reader_extract_tables_from_document.htm&release=264.0.0&type=5)**  
    Enable Amazon Textract Tables to extract tabular information from the documents.
7. **[Extraction Using Queries for Intelligent Form Reader](https://help.salesforce.com/s/articleView?id=ind.form_reader_extraction_use_queries.htm&release=264.0.0&type=5)**  
    Enable Amazon Textract Queries to extract information using natural language queries.
8. **[View and Manage Your Templates](https://help.salesforce.com/s/articleView?id=ind.form_reader_view_and_manage_mappings.htm&release=264.0.0&type=5)**  
    In the template page, the extracted document appears as a thumbnail with the extraction status details. The auto-extracted fields appear in the Document Fields column. You can change the view of the extracted document pages, and navigate across documents and pages of a document.
9. **[Flow Actions](https://help.salesforce.com/s/articleView?id=ind.form_reader_flow_actions.htm&release=264.0.0&type=5)**  
    Extract text from an uploaded document or get the active OCR template details by using actions in Salesforce Flows.
10. **[Sample Flow to Extract and Store Text in Records](https://help.salesforce.com/s/articleView?id=ind.form_reader_complete_flow_actions.htm&release=264.0.0&type=5)**  
    Create a flow in Flow Builder with the Intelligent Form Reader Flow actions to extract text from uploaded documents or based on one or more content document IDs, and to get the active OCR template details. Then use Apex to create records for storing the extracted text.