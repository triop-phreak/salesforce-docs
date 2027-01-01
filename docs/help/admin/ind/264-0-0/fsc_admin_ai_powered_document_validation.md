---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ce26d3bbc6539d3089a6a53460ce89adf70c468748b676775c3a0931106b1d2
title: AI-Powered Document Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_ai_powered_document_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_ai_powered_document_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fef91518df8dc7aaeadbe55aa199a70bff2a32d070f52d4276461fad14a3860
description: Use generative AI to verify that user-submitted documents match your Salesforce records. This feature extracts data from uploaded files and highlights discrepancies to help you maintain data standards and speed up compliance workflows.
products:
  - Financial Services
release: "264"
---
# AI-Powered Document Validation

Use generative AI to verify that user-submitted documents match your Salesforce records. This feature extracts data from uploaded files and highlights discrepancies to help you maintain data standards and speed up compliance workflows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have <span>Financial Services Cloud</span> enabled.</td></tr></tbody></table>

The AI-Powered Document Validation feature automates data extraction and verification from user-submitted documents. It uses [Document AI](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai.htm&language=en_US) to extract information and an LLM-based validation engine to compare it with existing Salesforce records. The tool extends Advanced Document Validation and highlights discrepancies between the document and Salesforce records, and offers an AI-generated explanation about the difference. Seamlessly audit and eliminate the need for manual, line-by-line reviews.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note This feature uses [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US) and is provided on a separate infrastructure with different security protections and physical hosting locations than those of the Services. Generative AI can produce inaccurate or harmful responses. Review the output for accuracy and safety. Use of Document AI impacts consumption of credits. For information on usage, see [Document AI Features](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai.htm&type=5&language=en_US) and for details on infrastructure, see [Salesforce Trust and Compliance Documentation](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/).

- **[Setup and Configuration of AI-Powered Document Validation](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_setup_configure_ai_powered_doc_validation.htm&release=264.0.0&type=5)**  
    To automate the verification of user-submitted documents, you provision Data 360, enable the validation engine, and define the field-matching logic. This setup helps the system compare extracted file data against your Salesforce records with generative AI.
- **[Validate Document Checklist Item with AI-Powered Document Validation](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_document_validation_validate_with_ai.htm&release=264.0.0&type=5)**  
    Use AI-generated insights to review discrepancies between an uploaded document and your Salesforce records. Quickly approve or reject files during the review process based on these insights.