---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c3db34b9d4949a19a5f9d68fc15cc6f61032febc6d517c0b4d7831d7bbf28e6
title: Document Generation Process Cleaner Utility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_document_generation_process_cleaner_utility.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_document_generation_process_cleaner_utility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a80101c029ae9dd5a5febf0c036d643e758c8ce7c894569cf0f2d11589abc8ba
description: The Document Generation Process Cleaner Utility permanently deletes records within a specified time frame to create space for content document generation in Salesforce. You can use the utility to delete the document generation process records and their associated token data content documents or only the token data content documents. The utility can clean up 100,000 records and their respective token data files of 1MB size in about 2 hours.
products:
  - Omnistudio Doc Gen
release: "264"
---
# Document Generation Process Cleaner Utility

The Document Generation Process Cleaner Utility permanently deletes records within a specified time frame to create space for content document generation in Salesforce. You can use the utility to delete the document generation process records and their associated token data content documents or only the token data content documents. The utility can clean up 100,000 records and their respective token data files of 1MB size in about 2 hours.

During server-side document generation, the TokenDataContentDocumentId field in the Document Generation Process entity is used for passing token data that’s more than 131k characters. The TokenDataContentDocumentId field references ContentDocument records that hold the JSON token data as .txt or .json files.

The utility calls cleanDocumentGenerationProcessAndContentDocument and cleanContentDocument Apex class methods.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)

Note

- Deleting content documents that are part of an in-progress document generation request can cause the document generation request to fail.
- It might not be possible to retrieve the deleted data from the recycle bin by the calling Apex class methods cleanDocumentGenerationProcessAndContentDocument and cleanContentDocument.

- **[Apex Classes for Document Generation Process Cleaner Utility](https://help.salesforce.com/s/articleView?id=ind.doc_gen_apex_classes_for_document_generation_process_cleaner_utility.htm&release=264.0.0&type=5)**  
    Use the DocumentGenerationProcessCleanerUtility and BatchDeleteHelper Apex classes to create storage space for content document generation in Salesforce. Create these Apex classes using the sample code we've provided. If required, you can modify the statusList and batchSize fields.
- **[Run the Document Generation Process Cleaner Utility in Developer Console](https://help.salesforce.com/s/articleView?id=ind.doc_gen_run_the_document_generation_process_cleaner_utility_in_developer_console.htm&release=264.0.0&type=5)**  
    Use the Document Generation Process Cleaner Utility to either delete the document generation process records and their associated token data content documents or only the token data content documents.