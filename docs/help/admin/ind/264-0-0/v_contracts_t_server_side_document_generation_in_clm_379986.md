---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65d9609a5d566a75f0228d541927a4dadaeff9be8125ff0652bb4f71a9ee6b0b
title: Server-Side Document Generation in CLM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_server_side_document_generation_in_clm_379986.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_server_side_document_generation_in_clm_379986.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f75dcc88d46b17d7b93fba0ee416c39494db43332be72bf1d16c73033bc035a
description: Server-Side document generation is available in both the Omnistudio Foundation and Salesforce Industries packages. Server-Side document generation is an asynchronous process that's built for large and rendering-heavy documents and for document generation in batches. The Server-Side document generation service is secure and scalable and is hosted on Salesforce Hyperforce. The generated document is stored in your Salesforce org, and is attached to the object for which it's generated. You can submit up to 1,000 server-side document generation requests per hour, per org.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Server-Side Document Generation in CLM

Server-Side document generation is available in both the Omnistudio Foundation and Salesforce Industries packages. Server-Side document generation is an asynchronous process that's built for large and rendering-heavy documents and for document generation in batches. The Server-Side document generation service is secure and scalable and is hosted on Salesforce Hyperforce. The generated document is stored in your Salesforce org, and is attached to the object for which it's generated. You can submit up to 1,000 server-side document generation requests per hour, per org.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

Server-Side document generation is only supported in customer orgs and it isn't enabled by default. To enable this feature, see [Enable Server-Side Document Generation Setting for the Salesforce Industries Package](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_enable_server_side_document_generation_setting_for_the_salesforce_industriespackage_380019.htm&release=264.0.0&type=5 "Server-Side document generation is an asynchronous process that's built for large and rendering-heavy documents and to generate documents in batches. Server-Side document generation is only supported in customer orgs, and it isn't enabled by default.").

You can use Server-Side document generation as a service. It can generate .docx and .pptx documents, and convert them to .pdf by using either .docx or .pptx templates without any user interaction on the client browser. You can use Apex Classes, sample Integration Procedures, or a sample Omniscript to generate documents. You can also create your own Omniscripts by cloning and customizing the sample Omniscript to generate documents.

![The Single Doc (DOCX) server-side Omniscript and its Integration Procedures call processes and APIs in the Salesforce core to generate documents using Hyperforce.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_server_side_document_generation_flow.png)

Here are the reference topics for Server-Side document generation:

- Always set the IsServerSideDocGenEnabled custom setting as true. To create a custom setting, see [Enable Server-Side Document Generation Setting for the Salesforce Industries Package](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_enable_server_side_document_generation_setting_for_the_salesforce_industriespackage_380019.htm&release=264.0.0&type=5 "Server-Side document generation is an asynchronous process that's built for large and rendering-heavy documents and to generate documents in batches. Server-Side document generation is only supported in customer orgs, and it isn't enabled by default.").
- Client-Side document generation is better for some use cases, and Server-Side document generation is better for others. To review the factors to consider, see [Client-Side and Server-Side Document Generation in CLM Compared](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_client_side_and_server_side_document_generation_in_clm_compared_380073.htm&release=264.0.0&type=5 "Client-Side document generation is better for some use cases, and Server-Side document generation is better for others. A table summarizes the factors to consider.").
- Server-Side document generation supports a specific set of fonts for document templates. Custom fonts aren't supported. For more information, see [Fonts for Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_fonts_for_server_side_document_generation.htm&release=264.0.0&type=5 "Server-Side document generation supports a specific set of fonts for Document Templates. Custom fonts aren't supported.").
- A sample Apex class that creates a DocumentGenerationProcess instance. For more information see, [Sample Apex Code for Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_sample_apex_code_for_server_side_document_generation.htm&release=264.0.0&type=5 "Here's a sample code for creating an Apex class that creates a DocumentGenerationProcess instance.").
- A sample docGenerationSample/singleDocxServersideLwc Omniscript generates documents either from your Microsoft Word .docx or Microsoft PowerPoint .pptx templates by using server-side generation. For more information, see [Using the docGenerationSample/singleDocxServersideLwc Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singledocxserversidelwc_omniscript_387916.htm&release=264.0.0&type=5 "This Omniscript generates documents from your Microsoft Word DOCX or Microsoft PowerPoint PPTX templates using server-side generation. You enter the Object ID, pick a template, select different options for generating, and the Omniscript generates the document. There’s no preview. The resulting document is attached to the object for which it's generated.").
- The docGenerationSample/singleDocxServersideLwc Omniscript calls one of three sample Integration Procedures depending on its Service Function setting. Each of these Integration Procedures calls a different method of the DocumentServiceGateway Apex class by using different parameters to generate documents. You can use these integration procedures independent of the Omniscript. For more information, see [Server-Side Document Generation Integration Procedures in CLM](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_server_side_document_generation_integration_procedures_in_clm_388112.htm&release=264.0.0&type=5 "The docGenerationSample/singleDocxServersideLwc Omniscript calls one of three Integration Procedures depending on its Service Function setting. Each of these Integration Procedures calls a different method of the DocumentServiceGateway Apex class by using different parameters.").

- **[Enable Server-Side Document Generation Setting for the Salesforce Industries Package](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_enable_server_side_document_generation_setting_for_the_salesforce_industriespackage_380019.htm&release=264.0.0&type=5)**  
    Server-Side document generation is an asynchronous process that's built for large and rendering-heavy documents and to generate documents in batches. Server-Side document generation is only supported in customer orgs, and it isn't enabled by default.