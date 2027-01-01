---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8d509743387fc83a40c9b50d00ca41afd5ba7f47113225b3397ccd6f22288e1
title: Client-Side Document Generation in CLM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_client_side_document_generation_in_clm_380049.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_client_side_document_generation_in_clm_380049.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ccb05ccb1252a1a13a52f0c65c29b8c6523da5991810d58ac1b70ccfe0b57b7
description: Client-Side document generation is a synchronous process that results in a downloadable preview of the generated documents. You can generate documents from Microsoft Word (.docx), Microsoft PowerPoint (.pptx), and Web templates. These templates can include values from any JSON-based data in the text, including data from any Salesforce object. You can optionally convert the resulting documents to .pdf format.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Client-Side Document Generation in CLM

Client-Side document generation is a synchronous process that results in a downloadable preview of the generated documents. You can generate documents from Microsoft Word (.docx), Microsoft PowerPoint (.pptx), and Web templates. These templates can include values from any JSON-based data in the text, including data from any Salesforce object. You can optionally convert the resulting documents to .pdf format.

With Client-Side document generation, you can generate contracts, proposals, quotes, reports, non-disclosure agreements, service agreements, and so on. You can generate documents by using the specified sample Client-Side Omniscripts. You can also create your own Omniscripts by cloning and customizing sample Omniscripts to generate documents.

Client-Side document generation supports Google Chrome, Mozilla Firefox, and Apple Safari browsers. Make sure that your browsers are up to date. Older versions of supported browsers aren't guaranteed to support client-side document generation feature. For more information, see [Supported Browsers and Devices for Client-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_supported_browsers_and_devices_for_vlocity_document_generation.htm&type=5&language=en_US).

![How the document generation Omniscript interacts with the record page for which the document is generated.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_client_side_document_generation_example.png)

Here are the reference topics for Client-Side document generation:

- Client-Side document generation is better for some use cases, whereas Server-Side document generation is better for others. To review the factors to consider, see [Client-Side and Server-Side Document Generation in CLM Compared](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_client_side_and_server_side_document_generation_in_clm_compared_380073.htm&release=264.0.0&type=5 "Client-Side document generation is better for some use cases, and Server-Side document generation is better for others. A table summarizes the factors to consider.").
- Client-Side document generation supports default fonts, extended fonts, and additional extended fonts for Asian languages. For more information, see [Fonts for Client-Side Document Generation in CLM](https://help.salesforce.com/s/articleView?id=ind.v_contracts_fonts_for_client_side_document_generation_in_clm_373540.htm&release=264.0.0&type=5 "Client-Side document generation supports default fonts, extended fonts, and additional extended fonts for Asian languages.").
- Sample Omniscripts support Client-Side document generation by using Microsoft Word .docx, Microsoft PowerPoint .pptx, and Web templates. To view the list of Omniscripts, see [CLM Omniscripts Overview](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clm_omniscripts_overview_386598.htm&release=264.0.0&type=5 "By using Vlocity Omniscripts, you can streamline your setup and workflow.").
- You can directly generate documents from any object such as a contract, order, quote, work order, or opportunity by integrating an Omniscript into a custom button. For a sample customization, see [Create a Custom Generate Document Button](https://help.salesforce.com/s/articleview?id=ind.doc_gen_create_a_custom_generate_document_button_394436.htm&type=5).
- Client-Side document generation is better for some use cases, and Server-Side document generation is better for others. For more information, see [Client-Side and Server-Side Document Generation in CLM Compared](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_client_side_and_server_side_document_generation_in_clm_compared_380073.htm&release=264.0.0&type=5 "Client-Side document generation is better for some use cases, and Server-Side document generation is better for others. A table summarizes the factors to consider.").

- **[Supported Browsers and Devices for Client-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_supported_browsers_and_devices_for_vlocity_document_generation.htm&release=264.0.0&type=5)**  
    See the supported browsers and devices for client-side document generation.