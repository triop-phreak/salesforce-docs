---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d409a398dc372654b0f69fe04fb1865c8a93d934255763ef631813d845ffa32
title: Document Generation Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_document_generation_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_document_generation_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a31de2e586fa582da31de922a27d2adcdb095c8804763d9ab6d021b115f3321e
description: Review these document generation limitations.
products:
  - Revenue Cloud
release: "264"
---
# Document Generation Limits

Review these document generation limitations.

  
| Document Generation Element | Standard Processing | Large Processing |
| --- | --- | --- |
| Supported record volume | Up to 10,000 records with context transforms Up to 50,000 records without context transforms. | 50,001–100,000 records |
| Transaction size | Up to 1,000 lines | Up to 15,000 lines |
| Token data payload | Standard document generation payload guardrails apply for file sizes up to 25 MB, with throughput of up to 2,500 documents per hour. | Large-processing payload guardrails support file sizes up to 25 MB, with throughput capped at 100 documents per hour. To process files larger than 25 MB, enable the Use Large File Size Processing flag in the Document Generation Process request. |
| Token mapping method | Multiple methods supported | Context Service only |
| Context transforms with Apex | Supported, including Apex-based context transforms, subject to synchronous Apex governor limits. See Salesforce Document Generation Hourly and Daily Org Limits. | Supported with asynchronous Apex governor limits. See Salesforce Document Generation Hourly and Daily Org Limits. |
| Context transforms with Data Processing Engine (DPE) | Supported | Supported with Large Context type. Make sure, DpeLargeScaleTfrmEnabled permission is turned on in your org. Some features aren't supported, including custom nodes, SObject-related processing, and CRMA. |
| Use case | Standard document generation scenarios | Large-processing payload guardrails support files up to 25 MB. To process files larger than 25 MB, enable the Use Large File Size Processing flag in the Document Generation Process request. The number of concurrent large document requests an org can support depends on the size of each underlying context instance: Up to 2,500 document requests if each instance holds 50,000 records or fewer. Up to 100 document requests if any instance holds more than 50,000 records. |