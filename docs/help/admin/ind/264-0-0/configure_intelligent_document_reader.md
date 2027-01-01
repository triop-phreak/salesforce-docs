---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c325eb67c5a67fca0f1329c0966c24948f3cb6835fd3b8efdc18d9b1efaf8602
title: Configure Intelligent Document Reader
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/configure_intelligent_document_reader.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.configure_intelligent_document_reader.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 377435d1576b97110cda28531ecc71fe9c1aab2b248b1cb14c33562295bd6f46
description: Enable Intelligent Document Reader, and configure the relevant features and permissions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Intelligent Document Reader

Enable Intelligent Document Reader, and configure the relevant features and permissions.

- **[Enable Intelligent Document Reader](https://help.salesforce.com/s/articleView?id=ind.enable_intelligent_document_reader.htm&release=264.0.0&type=5)**  
    To give users access to Intelligent Document Reader, enable the feature and select the named credential that you created for your Amazon Web Services (AWS) account.
- **[Assign Object Permissions for Intelligent Document Reader](https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_object_permissions.htm&release=264.0.0&type=5)**  
    Give users access to the objects they need for Intelligent Document Reader.
- **[Enable Image Preview for Documents](https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_enable_image_preview.htm&release=264.0.0&type=5)**  
    From Salesforce Files, enable image preview for the documents that users work with.
- **[Configure Global Content Extraction Settings](https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_configure_settings.htm&release=264.0.0&type=5)**  
    Configure the maximum number of pages that can be extracted at a time and the confidence score threshold. Enable Amazon Textract Analyze ID to extract information from identity documents. Enable Amazon Textract Tables to extract information from tables. Enable Amazon Textract Queries to extract information using natural language queries.
- **[Create Document Types](https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_create_document_types.htm&release=264.0.0&type=5)**  
    Create document types for each type of document that you want to extract information from. For example, if you want to extract information from identity documents, create a document type that can be used for all identity documents.
- **[Create Templates for Document Types](https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_create_mappings.htm&release=264.0.0&type=5)**  
    Create a template for each document type. Then, specify the objects and the object record types where you want to store the information extracted from the uploaded documents.
- **[Map Document Fields to Object and Record Type Fields](https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_map_fields.htm&release=264.0.0&type=5)**  
    Intelligent Document Reader extracts data from the incoming document and stores them in document fields. Select an object and an associated record type to store the extracted data and then map document fields to the fields of the selected object and record type.
- **[Extract Tables for Intelligent Document Reader](https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_extract_tables.htm&release=264.0.0&type=5)**  
    Enable Amazon Textract Tables to extract tabular information from the documents.
- **[Mapping Requirements for Tables in Intelligent Document Reader](https://help.salesforce.com/s/articleView?id=ind.mapping_requirements_for_tables_in_intelligent_document_reader.htm&release=264.0.0&type=5)**  
    When you use tables in Intelligent Document Reader, make sure that each table’s headers correspond accurately to the relevant object fields in Salesforce. This mapping ensures easy integration and accurate data extraction from documents.
- **[Use Queries to Extract Information](https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_extraction_using_queries.htm&release=264.0.0&type=5)**  
    Enable Amazon Textract Queries to extract information by using natural language queries.
- **[Flow Actions for Intelligent Document Reader](https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_flow_actions.htm&release=264.0.0&type=5)**  
    Extract text from an uploaded document or get the active OCR template details by using actions in Salesforce Flows.
- **[Sample Flow to Extract and Store Text in Records](https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_complete_flow_actions.htm&release=264.0.0&type=5)**  
    Create a flow in Flow Builder by using Intelligent Document Reader Flow actions to extract text from uploaded documents or content document IDs. Get the active OCR template details, and then use Apex to create records for storing the extracted text.