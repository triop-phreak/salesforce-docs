---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31c01efbf0f56ae82356a86f580bc56d946e5fb4fafc681f6164041e4f4719a5
title: Salesforce Document Generation Batch Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_document_generation_batch_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_document_generation_batch_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1288545b0f51ed2079d6af05a08ecafd44cdbed39be51cba2e8bebd76d5e9b40
description: The Document Generation Batch Process feature allows you to group and manage many single document generation process requests, all under a unique batch document generation ID.
products:
  - Salesforce Document Generation
release: "264"
---
# Salesforce Document Generation Batch Process

The Document Generation Batch Process feature allows you to group and manage many single document generation process requests, all under a unique batch document generation ID.

Here’s an example of how the Batch Document Generation feature can help you. Suppose that you have 1000 documents that must be generated, you can group them under a unique batch document generation ID. You’ll be able to monitor the batch status, track the success, failure, and progress of requests, and determine the completion of the entire process. After the document generation batch process is complete, you'll receive an email and an in-app notification.

You can add document generation process (DGP) requests to a batch when the batch is in New, In Progress, or Queued status. Salesforce processes only one batch at a time. If you enqueue a batch while another batch is running, the batch waits in the queue and starts after the current batch completes. You can’t modify a batch after it reaches the Completed status.

- **[Prerequisites for Salesforce Document Generation Batch Process](https://help.salesforce.com/s/articleView?id=ind.sf_doc_gen_prerequisites.htm&release=264.0.0&type=5)**  
    Before you proceed, make sure your organization meets these prerequisites.
- **[Enable Salesforce Document Generation Batch Process](https://help.salesforce.com/s/articleView?id=ind.sf_doc_gen_enable_document_generation_batch_process.htm&release=264.0.0&type=5)**  
    Before you can start using document generation batch processing, you must enable Document Batch Generation from Document Generation Settings.
- **[Create a Salesforce Document Generation Batch Process](https://help.salesforce.com/s/articleView?id=ind.sf_doc_gen_create_a_document_generation_batch_process.htm&release=264.0.0&type=5)**  
    Create a document generation batch process to group and manage a large number of single document generation process requests.
- **[Assign a Document Generation Request to a Salesforce Document Generation Batch Process](https://help.salesforce.com/s/articleView?id=ind.sf_doc_gen_assign_a_document_generation_request_to_a_document_generation_batch_process.htm&release=264.0.0&type=5)**  
    When you create a document generation process request, you can assign it to a document generation batch process.
- **[Manage a Salesforce Document Generation Batch Process](https://help.salesforce.com/s/articleView?id=ind.sf_doc_gen_manage_a_document_generation_batch_process.htm&release=264.0.0&type=5)**  
    You can run, pause, queue, dequeue, and delete a document generation batch process. You can continue adding document generation processes to a batch while it is In Progress or Queued. You can run only one batch at a time. If multiple batches are queued, they run sequentially. You can’t modify a batch after it reaches completed.
- **[View the Status of a Salesforce Document Generation Batch Process](https://help.salesforce.com/s/articleView?id=ind.sf_doc_gen_view_document_generation_batch_process_status.htm&release=264.0.0&type=5)**  
    The Document Generation Batch Processes page provides a list of all batch processes.

#### See Also

- [Sample Apex Code for Generating Quotes in Batch](https://help.salesforce.com/s/articleView?id=ind.doc_gen_sample_apex_code_for_generating_quotes_in_batch.htm&type=5&language=en_US)