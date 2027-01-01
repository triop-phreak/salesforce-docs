---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d115d5ff39434c413f992f37256f2afeff9f18e6bae2f16af9ad2122bd3415ae
title: Document Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_document_validation_concept.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_document_validation_concept.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b61b9a5aed74c07ad6953d2a468f584368faaec6678ee0041a2238e68067ded
description: Standardize compliance reviews by comparing multi-level record hierarchies directly against uploaded files within Financial Services Cloud.
products:
  - Financial Services
release: "264"
---
# Document Validation

Standardize compliance reviews by comparing multi-level record hierarchies directly against uploaded files within Financial Services Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> editions that have <span>Financial Services Cloud</span> enabled.</td></tr></tbody></table>

## Compare Document Validation Component and Advanced Document Validation

Both Advanced Document Validation and Document Validation Component provide a side-by-side view to validate documents against record data, but differ in configuration flexibility and hierarchical depth.

Document Validation Component: A standard solution for validation against a fixed, direct object structure.

Advanced Document Validation: A configurable framework for complex, multi-level data structures that vary by document type.

  
| Feature | Document Validation Component | Advanced Document Validation |
| --- | --- | --- |
| Record Depth | Limited to the current record and its immediate parent or direct children. | Supports multi-level hierarchies. For example, Party Profile > Party Profile Address > Party Profile Risk. |
| Field Filtering | Shows all fields included in the field set. | Shows only specific field groups mapped to a specific document category and type. |
| Relationship Mapping | Relies on standard lookup relationships only. | Uses a visual hierarchy definition to traverse complex, lookup relationships. |
| User Experience | Users see fields that aren't relevant to the specific document being validated. | Users see a curated list of fields tailored exactly to the document in front of them. |
| Admin Control | No control for the admin to curate the records for validation. | Ability to define different fields for validation given the context of the document checklist item for validation. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note If Advanced Document Validation is turned off, the document validation component handles document validation in the document checklist item.

- **[Document Validation Component](https://help.salesforce.com/s/articleView?id=ind.fsc_document_validation.htm&release=264.0.0&type=5)**  
    Validate a document in a Document Checklist Item against data from the Salesforce records. You can validate against multiple object records at a time.
- **[Advanced Document Validation](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_advanced_document_validation.htm&release=264.0.0&type=5)**  
    Standardize your compliance reviews by using Advanced Document Validation to compare multi-level record hierarchies against uploaded files. This configurable framework eliminates irrelevant data by showing only the specific field groups required for a particular document type to verify document information against Salesforce records.
- **[AI-Powered Document Validation](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_ai_powered_document_validation.htm&release=264.0.0&type=5)**  
    Use generative AI to verify that user-submitted documents match your Salesforce records. This feature extracts data from uploaded files and highlights discrepancies to help you maintain data standards and speed up compliance workflows.