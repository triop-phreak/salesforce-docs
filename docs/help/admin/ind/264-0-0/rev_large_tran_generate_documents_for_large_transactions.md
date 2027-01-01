---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d53e13cc63a3b84a9862d46994e06b56d51ab9a7749286b319ec6837be2c6043
title: Generate Documents for Large Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_generate_documents_for_large_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_generate_documents_for_large_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 506902064764f5af94d0dff0274ea2ca70fc339c6dcd2aa22a59c5d59eb09deb
description: Generate documents from high-volume transactions, such as large telecom invoices, manufacturing quotes, and insurance schedules by using Context Service to transform datasets that exceed standard processing limits. To use Data Processing Engine (DPE) transformations with large processing, contact your Salesforce account executive to enable the DpeLargeScaleTfrmEnabled permission in your org. This table outlines how document generation behaves for standard and large datasets.
products:
  - Revenue Cloud
release: "264"
---
# Generate Documents for Large Transactions

Generate documents from high-volume transactions, such as large telecom invoices, manufacturing quotes, and insurance schedules by using Context Service to transform datasets that exceed standard processing limits. To use Data Processing Engine (DPE) transformations with large processing, contact your Salesforce account executive to enable the DpeLargeScaleTfrmEnabled permission in your org. This table outlines how document generation behaves for standard and large datasets.

- **[Document Generation Limits](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_document_generation_limits.htm&release=264.0.0&type=5)**  
    Review these document generation limitations.
- **[When to Use Large Document Processing](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_when_to_use_large_document_processing.htm&release=264.0.0&type=5)**  
    Use large document processing when record volume exceeds standard guardrails. Stay on regular processing, Context Service token mapping, and default routing unless you need higher record or file-size limits.