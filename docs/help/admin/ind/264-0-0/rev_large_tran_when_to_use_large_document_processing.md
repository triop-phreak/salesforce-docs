---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70be61df64ea2ac21bb2d2eeef8348573064a81518f591b4426975f96193a466
title: When to Use Large Document Processing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_when_to_use_large_document_processing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_when_to_use_large_document_processing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c674ce60b476db1119e39c1e4f46a6b5775cc147e078697f3a10fbd93aac597
description: Use large document processing when record volume exceeds standard guardrails. Stay on regular processing, Context Service token mapping, and default routing unless you need higher record or file-size limits.
products:
  - Revenue Cloud
release: "264"
---
# When to Use Large Document Processing

Use large document processing when record volume exceeds standard guardrails. Stay on regular processing, Context Service token mapping, and default routing unless you need higher record or file-size limits.

- Use large processing only with Context Service token mapping method.
- Use regular context processing when your dataset is within standard guardrails. Regular processing is generally faster than large processing.
- Use large processing only when standard processing guardrails are exceeded.
- Context processing guardrails are based on record volume, up to 50,000 records for regular processing and up to 100,000 records for large processing.
- Context processing type doesn't impose additional token data size limits. Standard document generation payload guardrails still apply.
- Use the default routing path for document generation in most scenarios. If needed, set the Use Large File Size Processing flag in the Document Generation Process request to route requests to Large File Size (LFS). Use this flag only when necessary: LFS supports larger file sizes but has lower hourly document-generation throughput than standard single-request and batch processing.