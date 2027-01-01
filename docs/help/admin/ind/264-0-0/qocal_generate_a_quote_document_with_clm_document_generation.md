---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 966a29f4d6de07898962cbcc82ac76d132079fd391b994d0d89e1f5850f3bd86
title: Generate a Quote Document with CLM Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_generate_a_quote_document_with_clm_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_generate_a_quote_document_with_clm_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6084728b0bae04e570c441c3794e64ae485ebd71552d7b94632b58d61b6ea8e
description: Generate a large-scale PDF document from a quote. Select a document template, preview the generated PDF, and access the saved document from the quote.
products:
  - Revenue Cloud
release: "264"
---
# Generate a Quote Document with CLM Document Generation

Generate a large-scale PDF document from a quote. Select a document template, preview the generated PDF, and access the saved document from the quote.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

Before you generate a quote document, set up [CLM Document Generation for quotes](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_document_generation_overview_379872.htm&type=5&language=en_US).

1. On the quote record page, select **Generate Document**.
2. In the Generate Quote Document window, select a document template.
3. Select **Generate**.

Salesforce saves the PDF to the quote. Track the save progress on the Related tab. After Salesforce links the PDF to the quote, the document appears in the Quote PDFs related list. Select the PDF name to open PDF Preview.