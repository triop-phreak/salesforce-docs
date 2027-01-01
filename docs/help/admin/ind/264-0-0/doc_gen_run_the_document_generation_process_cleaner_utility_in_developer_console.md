---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a9bbd98e49c0786d94737b9b9cb5fc28ccd3af56d79242aecf95cf66c062b88
title: Run the Document Generation Process Cleaner Utility in Developer Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_run_the_document_generation_process_cleaner_utility_in_developer_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_run_the_document_generation_process_cleaner_utility_in_developer_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e54652fe55afb888e0d4c9351e8ea270b91dcdbe8ff13a703a5017976c65dc99
description: Use the Document Generation Process Cleaner Utility to either delete the document generation process records and their associated token data content documents or only the token data content documents.
products:
  - Omnistudio Doc Gen
release: "264"
---
# Run the Document Generation Process Cleaner Utility in Developer Console

Use the Document Generation Process Cleaner Utility to either delete the document generation process records and their associated token data content documents or only the token data content documents.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)

Note If you haven't created the cleaner utility classes yet, follow the instructions in [Apex Classes for Document Generation Process Cleaner Utility](https://help.salesforce.com/s/articleView?id=ind.doc_gen_apex_classes_for_document_generation_process_cleaner_utility.htm&release=264.0.0&type=5 "Use the DocumentGenerationProcessCleanerUtility and BatchDeleteHelper Apex classes to create storage space for content document generation in Salesforce. Create these Apex classes using the sample code we've provided. If required, you can modify the statusList and batchSize fields.").

1. Click ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/resources-product/images/doc_gen/doc_gen_setting_icon.png) to open the quick access menu, and then select **Developer Console**.
2. From the Debug menu, select **Open Execute Anonymous Window**.
3. Copy one of the statements in the Enter Apex Code dialog and specify the start and end times.
    1. To call cleanDocumentGenerationProcessAndContentDocument:
        
        ```java
        DocumentGenerationProcessCleanerUtility obj = new DocumentGenerationProcessCleanerUtility();
        DateTime starttime= DateTime.newInstanceGmt(2022,11,08,18,49,48);
        DateTime endtime= DateTime.newInstanceGmt(2022,11,09,01,20,48);
        obj.cleanDocumentGenerationProcessAndContentDocument(starttime,endtime);
        ```
    2. To call cleanContentDocument use:
        
        ```java
        DocumentGenerationProcessCleanerUtility obj = new DocumentGenerationProcessCleanerUtility();
        DateTime starttime= DateTime.newInstanceGmt(2022,11,08,18,49,48);
        DateTime endtime= DateTime.newInstanceGmt(2022,11,09,01,20,48);
        obj.cleanContentDocument(starttime,endtime);
        ```
4. Select the statement you pasted.
5. Click **Execute Highlighted**.
    
    You can view the batch job ID and the count of successfully deleted records in the log files.
6. Close the Developer Console.