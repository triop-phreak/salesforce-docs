---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a06df747a5694e5c824b6b8c0eec74c154e804ed2546f2b4cc1f8dc50b543133
title: What can you do with Salesforce Document Generation?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_what_can_you_do_three.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_what_can_you_do_three.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a89bb4bedc44c45fba9bc4be6740fdb759bbf2d3d468160899df2ac82f251acf
description: Salesforce Document Generation enables the creation of various documents, such as contracts, proposals, quotes, and reports directly within Salesforce. Templates built in Microsoft Word (.docx) or PowerPoint (.pptx) serve as the foundation, incorporating data from any JSON-based source, including Salesforce objects. The generated documents can be converted into PDF format, and multiple PDFs can be merged into one using the merge feature. Document Generation operates using the standard runtime permission sets.
products:
  - Salesforce Document Generation
release: "264"
---
# What can you do with Salesforce Document Generation?

Salesforce Document Generation enables the creation of various documents, such as contracts, proposals, quotes, and reports directly within Salesforce. Templates built in Microsoft Word (.docx) or PowerPoint (.pptx) serve as the foundation, incorporating data from any JSON-based source, including Salesforce objects. The generated documents can be converted into PDF format, and multiple PDFs can be merged into one using the merge feature. Document Generation operates using the standard runtime permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)

Note Note: If you're using the Omnistudio managed package runtime permission sets, see [Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_document_generation_overview_389381.htm&type=5&language=en_US).

## Salesforce Document Generation

- Template Design: Design templates in Microsoft Word and PowerPoint.
- Template Migration: Export and import document templates between Salesforce orgs, for deployment across environments. However, export and import isn’t supported with Microsoft 365 add-in.
- Template Design Tools: Use the DocGen Designer within Salesforce or leverage the integration with Microsoft 365 for template creation (only with Salesforce Contracts).
- Data Mapping, Transformation, and Merging: Automatically populate templates with data from Salesforce records or other JSON sources. Data mapping involves selecting specific data fields from source objects. This mapped data can then undergo transformation, where formulas are applied to modify the data as needed. Finally, data merging automatically populates the document template by replacing designated tokens with the mapped and transformed data. Omnistudio and Omnistudio for managed packages support data mappers for these processes.
- Multiple Output Formats: Generate documents in .docx, .pptx, and .pdf formats.
- Server-Side Generation: An asynchronous process optimized for generating large, complex documents and handling batch requests. This occurs on Salesforce's Hyperforce infrastructure, and the generated documents are stored back in your Salesforce org. See [Hourly and Daily Org Limits](https://help.salesforce.com/s/articleView?id=ind.doc_gen_document_generation_limits_docgen_two.htm&type=5&language=en_US).
- Batch Processing: Group multiple document generation requests for efficient handling.
- Customization: Use sample Omniscript, or Apex classes to automate your document generation steps, or create your own tailored solutions.
- Integration with Salesforce Contracts: Designed to manage contract document versions throughout their lifecycle.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)
    
    Note Client-Side document generation isn’t supported.