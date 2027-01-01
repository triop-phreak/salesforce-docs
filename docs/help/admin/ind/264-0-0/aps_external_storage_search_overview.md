---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 263a498dc40cfd2ae4be2dcb018ce99c854acf61bd64d54c26fccff5279c37e7
title: Search Amazon S3 Files by Meaning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_external_storage_search_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16cb29245fcc1afbc48671a64fe27cd6f399c872c375354e480a569a78ad1e4d
description: Find information inside documents, audio, video, and images stored in Amazon S3 by using natural-language queries.
products:
  - Public Sector
release: "264"
---
# Search Amazon S3 Files by Meaning

Find information inside documents, audio, video, and images stored in Amazon S3 by using natural-language queries.

When your agency stores case files in Amazon S3, you can enable External Storage Search so that your team finds information by meaning, not just exact keywords. Investigators and analysts enter a natural-language query to find specific information inside any file—text in documents, spoken words in audio or video, and text in images—without opening each file individually.

Search understands intent, not just keywords. For example, a search for "fled" also surfaces files that mention "absconded" or a video where someone says "ran away." Results are ranked by relevance and include content snippets and timestamps that link directly to the source—the page in a document or the moment in a recording. You can scope a search to a single Salesforce record.

External Storage Search uses your existing Amazon S3 connection with an AWS search service. It layers full-text indexing, optical character recognition (OCR), automatic audio and video transcription, and semantic understanding on top of your stored files. The feature supports phrase and wildcard queries. You can use either Amazon Bedrock or Amazon Kendra as the search service. Users search file content by conversing with an Agentforce agent or directly from a record page using the External Storage Semantic Search component.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Search enforces your org's existing Salesforce sharing and permission rules. Users see results only for files they have access to.