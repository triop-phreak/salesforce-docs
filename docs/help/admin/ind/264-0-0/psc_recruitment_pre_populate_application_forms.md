---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6425d8f009aab664a91bd6ae4da029e8c2bd0cbd00d20d6a465cc49d5fb46b14
title: Unstructured Document Processing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_pre_populate_application_forms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_pre_populate_application_forms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e60f96f4ceba0df68f49fae7f3dd8aea60b21f54ff5ba63c989a78304f127e29
description: Agencies process a high volume of unstructured documents, such as applications, invoices, certificates, resumes, and supporting evidence. With Unstructured Document Processing, your agency can automatically extract information from files and convert it into structured data in Salesforce.
products:
  - Public Sector
release: "264"
---
# Unstructured Document Processing

Agencies process a high volume of unstructured documents, such as applications, invoices, certificates, resumes, and supporting evidence. With Unstructured Document Processing, your agency can automatically extract information from files and convert it into structured data in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Instead of manually entering data that already exists in their documents, users provide a file, and Unstructured Document Processing extracts the relevant fields and pre-populates a form. Users can either upload files directly or use files stored externally in Amazon S3. Users review and confirm the information before submitting. The result is faster submissions, fewer errors, and higher completion rates.

## Unstructured Document Processing Use Cases

Choose your feature area to set up document extraction for your agency.

  
| Feature Area | Goal | Topics |
| --- | --- | --- |
| Benefit Management | Pre-populate integrated benefit applications with data from applicants' documents. | [Configure Document Schema for Integrated Application](https://help.salesforce.com/s/articleView?id=ind.aps_bm_ia_configure_document_schema.htm&type=5&language=en_US) |
| Licensing and Permitting | Pre-populate license and permit applications with data from applicants' documents. | [Configure a Document Schema for Licenses and Permits](https://help.salesforce.com/s/articleView?id=ind.aps_agentic_application_intake_document_schema.htm&type=5&language=en_US) |
| Provider Management | Populate claims with data from provider invoices. | [Configure Invoice Extraction for Claim Submission](https://help.salesforce.com/s/articleView?id=ind.aps_claims_invoice_extraction_overview.htm&type=5&language=en_US) |
| Talent Recruitment Management | Pre-populate recruitment application forms with data from resumes. | [Set Up Unstructured Document Processing for Resumes](https://help.salesforce.com/s/articleView?language=en_US&id=ind.psc_recruitment_enable_unstructured_document_processing.htm&type=5) |

## Supported File Formats and Limits

- File formats: PDF, JPG, and PNG
- Maximum file size: 10 MB
- Maximum PDF pages: 25 pages per document
- API rate limit: 20 requests per minute