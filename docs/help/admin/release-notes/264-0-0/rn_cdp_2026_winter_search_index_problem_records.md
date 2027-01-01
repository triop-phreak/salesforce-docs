---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4e3b88447ffead418e18e3968ad96ab90c56a5878cf29ef1f056a2cf2316690
title: Troubleshoot Search Index Processing Errors with Problem Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_search_index_problem_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_search_index_problem_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d0ccb20ebd23420a2676824d03986a103c374ef053b6b31909762959e3f8963
description: Find and fix errors that occur when Data 360 processes a search index. If a search index can't process a file or record, Data 360 logs a problem record DLO, along with the reason. Use these details to fix issues such as expired credentials, unsupported file formats, or prepended fields that exceed the token limit, without waiting for Salesforce Customer Support.
products:
  - Cross Cloud
release: "264"
---
# Troubleshoot Search Index Processing Errors with Problem Records

Find and fix errors that occur when Data 360 processes a search index. If a search index can't process a file or record, Data 360 logs a problem record DLO, along with the reason. Use these details to fix issues such as expired credentials, unsupported file formats, or prepended fields that exceed the token limit, without waiting for Salesforce Customer Support.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions. This functionality is available in all commercial regions and in Government Cloud.

**When:** This functionality is available starting December 14, 2026, for newly created search indexes. The problem records DLO isn't available for file-based indexes created through Agentforce Data Library.

**Why:** Previously, search index refresh history showed only that processing failed or that files were skipped. Problem records identify which file or record was skipped and why.

#### See Also

- [_Salesforce Help_: Troubleshoot Indexing Errors with Problem Records Log](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_problem_records.htm&language=en_US)