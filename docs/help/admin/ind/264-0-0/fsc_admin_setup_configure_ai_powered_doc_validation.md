---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fafd969b73d73fe92b2571b1eba7ce52f211c7dcc005aa078a45a220657e53ce
title: Setup and Configuration of AI-Powered Document Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_setup_configure_ai_powered_doc_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_setup_configure_ai_powered_doc_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a65e5486beb70fa48c0fce9e1038b64f9e542a8424a20f9530aae8e921e40d32
description: To automate the verification of user-submitted documents, you provision Data 360, enable the validation engine, and define the field-matching logic. This setup helps the system compare extracted file data against your Salesforce records with generative AI.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of AI-Powered Document Validation

To automate the verification of user-submitted documents, you provision Data 360, enable the validation engine, and define the field-matching logic. This setup helps the system compare extracted file data against your Salesforce records with generative AI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have <span>Financial Services Cloud</span> enabled.</td></tr></tbody></table>

- **[Enable Prerequisite Features for AI-Powered Document Validation](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_document_validation_enable_ai_prerequisites.htm&release=264.0.0&type=5)**  
    Before you configure AI-powered validation, ensure that the core Salesforce infrastructure is active. This includes Data 360, Advanced Document Validation, and Document Checklist Items.
- **[Turn On AI-Powered Document Validation](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_document_validation_turn_on_ai.htm&release=264.0.0&type=5)**  
    Activate the generative AI engine that compares extracted document data against your Salesforce records. This step requires specific permissions and a connection to Einstein generative AI.
- **[Set Up Document Validation Definitions for AI-Powered Document Validation](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_document_validation_set_up_definitions_ai.htm&release=264.0.0&type=5)**  
    Create definitions to map specific fields in a document to the corresponding fields in a Salesforce record. These definitions establish the criteria for AI comparison.
- **[Automate Validation with Flow Builder](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_document_validation_automate_with_flow.htm&release=264.0.0&type=5)**  
    Use an autolaunched flow to trigger the document extraction and comparison process when a user uploads a file. The flow sends the document to the AI engine, which evaluates the content against your validation definitions.