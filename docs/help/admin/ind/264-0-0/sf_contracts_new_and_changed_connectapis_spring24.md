---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89396f64a9c37c812f83ec4683de3163f5af13f9ba667b19ed5f7e5f8cc2cf66
title: New and Changed Salesforce Contracts Connect APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_new_and_changed_connectapis_spring24.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_new_and_changed_connectapis_spring24.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7fa66b6a8871aa5aba84187b4d8c55650ea98222efdd7e4b534646b90f7949a
description: Integrate intranet sites, and third-party web applications with Salesforce using Salesforce Contracts Connect REST API. These resources are new or have changes.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# New and Changed Salesforce Contracts Connect APIs

Integrate intranet sites, and third-party web applications with Salesforce using Salesforce Contracts Connect REST API. These resources are new or have changes.

Document Template (GET, PATCH, POST)

Retrieve a list of document templates in the document generation

Make a GET request to the new /connect/docgen/document-templates?offset=${offset}&limit=${limit}&searchString=&{searchString} resource.

New response body: Document Template List

Update document template in the document generation

Make a PATCH request to the new /connect/docgen/document-templates?documentTemplateId=${documentTemplateId}

New request body: Document Template Update Input

New response body: Document Template

Create or update document templates in the document generation

Make a POST request to the new /connect/docgen/document-templates?documentTemplateId=${documentTemplateId}&action=${action}

New request body: Document Template Request

New response body: Document Template

Content Document Details (PATCH)

Update the content document details associated with a contract document version

Make a PATCH request to the new /connect/clm/contract-document-version/${contractDocumentVersionId}/content-document?contentDocumentId= {contenDocumentId}&share=true/false

New response body: Generic Output

Contract Document Version for Customer Community User (GET)

Get the latest details of a contract document version based on a contract ID

Make a GET request to the new /connect/clm/cc/contract/${contractId}/contract-document-version

New response body: Contract Document Version CC Response

Checkout

Template Input

This request body has these new properties.

- external​Review​Type
- isExternal​Review​Import

## See Also

[Salesforce Contracts Developer Documentation](https://developer.salesforce.com/docs/atlas.en-us.clm_developer_guide.meta/clm_developer_guide/clm_intro.htm)