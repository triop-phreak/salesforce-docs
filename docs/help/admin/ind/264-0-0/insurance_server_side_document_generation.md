---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cef5b5b1f47ea87cf5dbc78fe775fdf27972d5d07d9047ca7e692e9662d6cbe
title: Server-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_server_side_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_server_side_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee91ea79eda779ac4559a1a262dcb946f5d98be57e307b885a94cafec605aad2
description: Use server-side document generation for automatic or asynchronous invocation, and for documents with lots of token processing, tabulation, or line items.
products:
  - Insurance
release: "264"
---
# Server-Side Document Generation

Use server-side document generation for automatic or asynchronous invocation, and for documents with lots of token processing, tabulation, or line items.

**Where:** Server-side document generation is available as a pilot feature in Vlocity Contract Lifecycle Management for Summer '21 Vlocity Insurance. To request consideration for the pilot program, contact Salesforce Support.

**Why:** Client-side document generation has limitations: it's best for ad hoc generation of lightweight documents that don't overload web browser resources. Server-side document generation overcomes these limitations. It supports automatic or asynchronous invocation, and it can handle documents with lots of token processing, tabulation, or line items.

**How:** A sample OmniScript is provided that can perform server-side document generation based on any Microsoft Word or PowerPoint template with data from any Salesforce object.