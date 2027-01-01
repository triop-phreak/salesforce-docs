---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d88db2957217a33695755d1925382bbcca386daf245701f07e79acdcf3974f7
title: Quote Document Generation and E-Signature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_quote_document_esign.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_quote_document_esign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfb0c845b58b294bec4ece8cf536a2054724cb1ff5213400d9db5953e616c081
description: The Quote Document Generation and E-Signature bundle provides a guided process for generating a quote document and sending it to a customer for electronic signature. Your sales reps work from the quote instead of exporting a document and uploading it to DocuSign separately.
products:
  - Revenue Cloud
release: "264"
---
# Quote Document Generation and E-Signature

The Quote Document Generation and E-Signature bundle provides a guided process for generating a quote document and sending it to a customer for electronic signature. Your sales reps work from the quote instead of exporting a document and uploading it to DocuSign separately.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

The Generate Quote Document and E-Sign quick action starts the Send Quote Document for E-Signature screen flow. Your sales reps select a document template, generate and preview the document, and enter the recipient's details and message. They can also merge supporting PDFs before sending.

A document envelope records the signature request and its relationship to the quote. Your sales reps get the envelope status from DocuSign. When the envelope is completed, status retrieval also attaches the signed document to the quote.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Install and evaluate the accelerator in a sandbox. Configure the installed DocuSign connection and assign user and template-file access before your sales reps use the quote action.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example A sales rep generates a cloud services agreement from a quote, merges a supporting PDF, and sends the document for signature. After the customer signs, the rep gets the envelope status to bring the completed status and signed document back to the quote.

- **[Quote Document Generation and E-Signature Components](https://help.salesforce.com/s/articleView?id=ind.rev_acc_quote_esign_components.htm&release=264.0.0&type=5)**  
    Review the flows, templates, DocuSign connection, and envelope actions used to generate, send, and track quote documents.