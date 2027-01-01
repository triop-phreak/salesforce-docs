---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dffeafc1e1b860d5ce32cd12060cb4dd7f89d1e7fbd634a54f3d2f07276835a5
title: Manage Document Check-In Behavior with Configurable Async Processing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_sf_contracts_async_checkin_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_contracts_async_checkin_setting.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22267d3516dac4c4214947eb787ef1db11c529b89beedab641baa8844c3f3ff5
description: Reduce latency and timeouts when checking in large documents with asynchronous processing. Check-in occurs asynchronously when a document contains more than 200 doc elements, such as sections, clauses, and tokens in the Microsoft 365 document. Async check-in is enabled by default, but you can disable it to make all check-ins run synchronously.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Manage Document Check-In Behavior with Configurable Async Processing

Reduce latency and timeouts when checking in large documents with asynchronous processing. Check-in occurs asynchronously when a document contains more than 200 doc elements, such as sections, clauses, and tokens in the Microsoft 365 document. Async check-in is enabled by default, but you can disable it to make all check-ins run synchronously.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Advanced license, or with the Salesforce Contracts license.