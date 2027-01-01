---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67c50dae55708f194762842d10e289b8ba7b3b2ca530bac7b019edabeb47491f
title: Edit Just-in-Time Retrievers in Retriever Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_edit_jit_retrievers.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_edit_jit_retrievers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90619bca621488ba560c515c01098727e1c4a9dc0b356e53451ac8f500b5e6ae
description: Use Retriever Builder to update the just-in-time (JIT) retrievers that Agentforce Data Library creates when you upload files. Retriever Builder is the same tool that you use for other retrievers. Previously, JIT retrievers were read-only.
products:
  - Cross Cloud
release: "264"
---
# Edit Just-in-Time Retrievers in Retriever Builder

Use Retriever Builder to update the just-in-time (JIT) retrievers that Agentforce Data Library creates when you upload files. Retriever Builder is the same tool that you use for other retrievers. Previously, JIT retrievers were read-only.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This functionality is available starting in early December 2026.

**Why:** A JIT retriever indexes your data at runtime, so you don't have to rebuild a search index after each change.

**How:** From Data 360, go to **AI Models**, and click **Retrieve**. Open your JIT retriever, which shows RealTimeSearchIndex in the Data Source column, and click **Edit Version** to open Retriever Builder. The editing experience matches other retrievers, except that in the Fields to Return section, you select from **Direct Attributes** and **Search Result Fields**. Related Attributes from the chunk and index data model objects aren't available as output fields.

Retrievers that Agentforce Data Library creates from Knowledge articles and Intelligent Context retrievers stay read-only.