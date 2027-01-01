---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1364364548e25184b82fecd14c0f1ae5f9bf6478a7b6e2ed14dfa4a58bf2860
title: Design and Configure Document Templates for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_configure_design_document_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_design_document_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d648ae2a930271f1a57cd4ab85d7b502b8e08cf2e98530dd6471c73f5fad236
description: Document templates define the structure, layout, and dynamic content of the contract documents that Salesforce Contracts generates.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Design and Configure Document Templates for Salesforce Contracts

Document templates define the structure, layout, and dynamic content of the contract documents that Salesforce Contracts generates.

Salesforce Contracts supports two approaches to document template design. The approach you use depends on your licensing and document generation requirements.

Salesforce Contracts document templates

Design DOCX and Microsoft 365 Word templates directly in Salesforce. Use Context Service to map Salesforce data to template tokens for dynamic document generation. You can export templates from one org and import them into another for deployment across environments. See [Document Management in Salesforce](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_management_in_salesforce.htm&type=5&language=en_US).

Omnistudio Document Generation templates

Design Microsoft Word and Microsoft PowerPoint templates using the Omnistudio Document Generation framework. This approach requires the Omnistudio license and supports both client-side and server-side document generation, custom classes, and dynamic content such as hyperlinks, rich text, and images. See [Omnistudio Document Generation Document Templates](https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_document_templates_392430.htm&type=5&language=en_US).