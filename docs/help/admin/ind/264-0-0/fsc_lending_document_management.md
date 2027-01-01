---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb001026190960fc885ba0fbbe86333f96e10ddd31b034973978d44a8387ce59
title: Document Management for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_document_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_document_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 693ae138e94cf7be1e07c6d3e66289fc75d79c64fa97447a25427e5552bb6185
description: Collect and organize the documents that applicants must submit during loan origination. Request specific documents, such as proof of identity or income, based on the applicant's profile and the loan product. To automate this process, set up document types, document categories, and a decision matrix.
products:
  - Financial Services
release: "264"
---
# Document Management for Digital Origination for Lending

Collect and organize the documents that applicants must submit during loan origination. Request specific documents, such as proof of identity or income, based on the applicant's profile and the loan product. To automate this process, set up document types, document categories, and a decision matrix.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Learn more about the key features of [Document Checklist Items](https://help.salesforce.com/s/articleView?id=ind.admin_doc_mgmt_overview.htm&type=5&language=en_US).

The documents that an applicant uploads depend on the applicant's profile and the specific loan product. For example, a primary applicant needs to upload a government ID as proof of identity and a recent salary slip as proof of income. However, a co-applicant or a different loan product requires different documents.

To support and automate this process, use document types, document categories, and a decision matrix.

Document types define each kind of document that you collect, such as a passport or salary slip.

Document categories group related document types, such as proof of identity or proof of income. Categories help users manage and retrieve related documents together.

A decision matrix maps a loan product, applicant type, and level to the document types required for that combination. When an applicant reaches the document upload step of a loan application, the decision matrix determines which documents to request.

- **[Set Up Document Types and Categories for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_set_up_document_types_categories.htm&release=264.0.0&type=5)**  
    Define the types of documents that you collect from applicants, and group related document types into categories, so that you can determine which documents an applicant must upload for a loan product.
- **[Create a Decision Matrix for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_disclosure_consent_create_document_upload.htm&release=264.0.0&type=5)**  
    Customize a document form that includes the ProductId, ApplicantType, Level, and DocTypeLabel.
- **[Considerations and Limitations for Document Upload for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_disclosure_consent_considerations.htm&release=264.0.0&type=5)**  
    There are certain points to consider when you set up document upload.

#### See Also

- [_Salesforce Help_: Document Tracking and Approvals](https://help.salesforce.com/s/articleView?id=ind.admin_doc_mgmt_overview.htm&type=5&language=en_US)