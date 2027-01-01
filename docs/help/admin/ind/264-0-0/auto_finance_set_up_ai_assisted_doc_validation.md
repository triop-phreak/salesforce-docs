---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4f0287804f7862d0b624b75c606cf9e1b38f0a3ac3e69b20c1e724efec2d858
title: AI-Powered Document Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_set_up_ai_assisted_doc_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_set_up_ai_assisted_doc_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a051823c5b35481993a36f40a61aa34531830245bedad114803162413c664817
description: Use generative AI to verify that user-submitted documents match your Salesforce records. Validate KYC documents against data in Salesforce records for Automotive loans and leases. This feature extracts data from uploaded files and highlights discrepancies to help you maintain data standards and speed up compliance workflows.
products:
  - Automotive
release: "264"
---
# AI-Powered Document Validation

Use generative AI to verify that user-submitted documents match your Salesforce records. Validate KYC documents against data in Salesforce records for Automotive loans and leases. This feature extracts data from uploaded files and highlights discrepancies to help you maintain data standards and speed up compliance workflows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Automate data extraction and verification from user-submitted documents. Use[Document AI](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai.htm&language=en_US) to Extract information and an LLM-based validation engine to compare it with existing Salesforce records. The tool extends Advanced Document Validation and highlights discrepancies between the document and Salesforce records, and offers an AI-generated explanation about the difference. Seamlessly audit and eliminate the need for manual, line-by-line reviews.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note This feature uses [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US) and is provided on a separate infrastructure with different security protections and physical hosting locations than those of the Services. Generative AI can produce inaccurate or harmful responses. Review the output for accuracy and safety. Use of Document AI impacts consumption of credits. For information on usage see[Document AI Features](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai.htm&type=5&language=en_US) and for details on infrastructure, see [Salesforce Trust and Compliance Documentation](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_important.png)

Important The topics linked in this document show the details of the AI-Powered Document Validation feature for Financial Services Cloud. But you can refer to the topics to follow the steps for using this feature for Automotive business operations, keeping in consideration the licenses and permission sets specific to Automotive.

Make sure to have these features enabled to use AI-Powered Document Validation.

- Automotive
- Automotive Generative AI
- Einstein
- Data 360
- Know Your Customer

Make sure to assign these permission sets to your users.

- Vehicle and Asset Lending
- Document Checklist Item
- Data Cloud Architect
- Prompt Template Manager

For detailed steps on setting up this feature, see [Setup and Configuration of AI-Powered Document Validation](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_setup_configure_ai_powered_doc_validation.htm&language=en_US&type=5).

For detailed steps on using this feature, see [Validate Document Checklist Item with AI-Powered Document Validation](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_document_validation_validate_with_ai.htm&language=en_US&type=5).