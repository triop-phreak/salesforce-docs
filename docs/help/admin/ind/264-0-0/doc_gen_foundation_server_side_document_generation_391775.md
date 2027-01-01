---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2039512b383ea641e1d7c13be8f9f1d033af37df8e9e3e8690b98cfa48dfd3c7
title: Omnistudio Server-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_foundation_server_side_document_generation_391775.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_server_side_document_generation_391775.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f77d2f9be6ba9961996a00c53d4e611f88303dcfbd20f5bfc2e93b459c3e8a1d
description: Server-Side document generation is an asynchronous process that's built to handle the rendering of large and complex documents, and for generating documents in batches. The Server-Side document generation service is secure and scalable and is hosted on Salesforce Hyperforce. The generated document is stored in your Salesforce org and is attached to the object for which it's generated.
products:
  - Omnistudio Document Generation
release: "264"
---
# Omnistudio Server-Side Document Generation

Server-Side document generation is an asynchronous process that's built to handle the rendering of large and complex documents, and for generating documents in batches. The Server-Side document generation service is secure and scalable and is hosted on Salesforce Hyperforce. The generated document is stored in your Salesforce org and is attached to the object for which it's generated.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_important.png)

Important Server-Side document generation is only supported in customer orgs and it isn't enabled by default. To enable this feature, see [Enable Server-Side Document Generation Setting for the Omnistudio Package](https://help.salesforce.com/s/articleView?id=ind.doc_gen_enable_server_side_docgen_setting_omnistudio_pkg.htm&release=264.0.0&type=5 "Server-Side document generation is an asynchronous process that's built for large and rendering-heavy documents and to generate documents in batches. Server-Side document generation is only supported in customer orgs, and it isn't enabled by default.").

Client-Side document generation is better for some use cases, whereas Server-Side document generation is better for others. To review the factors to consider, see [Client-Side and Server-Side Document Generation Compared](https://help.salesforce.com/s/articleView?id=ind.doc_gen_client_side_server_side_docgen_compared_392343.htm&release=264.0.0&type=5 "Omnistudio Document Generation provides both client-side and server-side document generation. To help you decide when to use each method, learn about their common use cases and limitations.").

You can use Server-Side document generation as a service. It can generate .docx and .pptx documents, and convert them to .pdf format by using .docx or .pptx templates without any user interaction on the client browser. To generate documents, use either Apex Classes, sample Integration Procedures, or a sample Omniscript. You can also create your own Omniscripts by cloning and customizing the sample Omniscript to generate documents. See [Hourly and Daily Org Limits in Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_limitations_with_document_generation_two.htm&type=5&language=en_US).

![The Single Doc (DOCX) server-side Omniscript and its Integration Procedures call processes and APIs in the Salesforce core to generate documents using Hyperforce.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/document_generation/images/clm234_server_side_document_generation_flow.png)

To meet your organization's needs, server-side document generation generally requires some customization.

If you aren't familiar with Omniscripts, Integration Procedures, or Apex, we highly recommend working with an implementation partner to help you build your document generation solution. See [Find Your Salesforce Partner](https://findpartners.salesforce.com/).

Use these resources to help you plan your customization:

- **[Enable Server-Side Document Generation Setting for the Omnistudio Package](https://help.salesforce.com/s/articleView?id=ind.doc_gen_enable_server_side_docgen_setting_omnistudio_pkg.htm&release=264.0.0&type=5)**  
    Server-Side document generation is an asynchronous process that's built for large and rendering-heavy documents and to generate documents in batches. Server-Side document generation is only supported in customer orgs, and it isn't enabled by default.
- **[Enable Access to Document Generation Processes from the App Launcher](https://help.salesforce.com/s/articleView?id=ind.doc_gen_access_dgp.htm&release=264.0.0&type=5)**  
    By default, the Document Generation Processes app isn't visible in the App Launcher. To make it available, update the user's profile settings.
- **[Omnistudio Server-Side Document Generation Omniscript](https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_server_side_document_generation_omniscript_391850.htm&release=264.0.0&type=5)**  
    The customizable sample fndSingleDocxServersideLwc Omniscript generates server-side documents from your Microsoft Word DOCX or Microsoft PowerPoint PPTX templates. You enter the Object ID, pick a template, select generation options, and generate the document.
- **[Omnistudio Server-Side Document Generation Integration Procedures](https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_server_side_document_generation_integration_procedures_392033.htm&release=264.0.0&type=5)**  
    The fndSingleDocxServersideLwc Omniscript calls one of three Integration Procedures depending on its ServiceFunction setting. Each of these Integration Procedures calls a different method of the DocumentServiceGateway Apex class by using different parameters.
- **[Sample Apex Code for Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_sample_apex_code_for_server_side_document_generation.htm&release=264.0.0&type=5)**  
    Here's a sample code that demonstrates how to generate documents on the server by inserting a DocumentGenerationProcess record. You can generate a document on the server either by directly passing token data, or by sending document template details and letting Salesforce fetch token data automatically.
- **[Document Generation Process Cleaner Utility](https://help.salesforce.com/s/articleView?id=ind.doc_gen_document_generation_process_cleaner_utility.htm&release=264.0.0&type=5)**  
    The Document Generation Process Cleaner Utility permanently deletes records within a specified time frame to create space for content document generation in Salesforce. You can use the utility to delete the document generation process records and their associated token data content documents or only the token data content documents. The utility can clean up 100,000 records and their respective token data files of 1MB size in about 2 hours.
- **[Document Generation Batch Process](https://help.salesforce.com/s/articleView?id=ind.doc_gen_document_generation_batch_process.htm&release=264.0.0&type=5)**  
    The Document Generation Batch Process feature allows you to group and manage a large number of single document generation process requests, all under a unique batch document generation ID.
- **[Terminate Long-Running Document Generation Requests](https://help.salesforce.com/s/articleView?id=ind.doc_gen_schedule_job_to_terminate_inprogress_docgen_requests.htm&release=264.0.0&type=5)**  
    Use the TerminateDocGenRequestCronJob scheduled job to maintain server-side document generation performance by preventing long-running requests from affecting system efficiency.