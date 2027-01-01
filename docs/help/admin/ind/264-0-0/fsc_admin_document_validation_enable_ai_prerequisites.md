---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ff6dbb315647967151f1e87b809b269db6670f3bd351697d84996c49c95a4f7
title: Enable Prerequisite Features for AI-Powered Document Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_document_validation_enable_ai_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_document_validation_enable_ai_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36c354ed5deb3a627e0433f400e5cd27f17df1b6d003abb02433bb0ea08621ee
description: Before you configure AI-powered validation, ensure that the core Salesforce infrastructure is active. This includes Data 360, Advanced Document Validation, and Document Checklist Items.
products:
  - Financial Services
release: "264"
---
# Enable Prerequisite Features for AI-Powered Document Validation

Before you configure AI-powered validation, ensure that the core Salesforce infrastructure is active. This includes Data 360, Advanced Document Validation, and Document Checklist Items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions that have <span>Financial Services Cloud</span> enabled.</td></tr></tbody></table>

1. [Turn on Einstein](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_enable.htm) to use generative AI features, and [enable Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_enable.htm&language=en_US) to allow AI-powered document validation to automatically generate validation instructions.
    
    Grant users access to the Prompt Template User permission set. For better validation results, use advanced LLM models.
2. [Turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US) and provision Data 360 to use Document AI, which extracts data from uploaded files.
    
    Document AI captures and prepares document information for validation against your Salesforce records to reduce manual data entry and improve processing speed.
3. Turn on [Know Your Customer](https://help.salesforce.com/s/articleView?id=ind.fsc_kyc_enable_kyc.htm&language=en_US) to establish the identity verification framework required for document validation.
    
    With this feature, you can associate document checklist items to core records, such as a party profile or an applicant, and validate extracted document data against the person or entity with high accuracy.
4. [Assign the Document Checklist Permission Set](https://help.salesforce.com/s/articleView?id=ind.admin_enable_dci_permissions.htm&language=en_US) and configure document checklist items to establish the framework required for automated verification.
    
    Grant users create and edit access to the Document Checklist Item Validated Target object. Create Document Category and Document Type and associate them with Document Checklist Item. Make sure that the Document Checklist Item parent object is Party Profile, Applicant, Application Form Product, or Application Form.
5. [Turn on Advanced Document Validation](https://help.salesforce.com/s/articleView?id=ind.fsc_document_validation_enable_advanced_document_validation.htm&language=en_US) to validate uploaded documents against data in your Salesforce records.
    
    Advanced Document Validation improves efficiency by defining exactly which fields need to be verified.