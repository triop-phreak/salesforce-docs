---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 383f7fa1ffe3f6170d7486f665c97bbdda4e08f92e5915bdc72e7005fa03b108
title: Find Flow Elements Faster with Synonym Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_builder_synonym_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_synonym_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9acf800dfa00e3f9a101b04b2a5aabad4c0ff739cb2105e9f35e9f17de440cd
description: Search the Flow Builder canvas with common terms such as delay, pause, or split instead of exact element names. Flow Builder ranks exact matches before synonym matches, so the element you expect still appears first.
products:
  - Cross Cloud
release: "264"
---
# Find Flow Elements Faster with Synonym Search

Search the Flow Builder canvas with common terms such as delay, pause, or split instead of exact element names. Flow Builder ranks exact matches before synonym matches, so the element you expect still appears first.

**Where:** This change applies to Flow Builder in Lightning Experience in Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**When:** This change is available with the December monthly release.

**Why:** You can find the element you need without knowing its technical name. For example, search for delay or pause to find Wait elements. Search for split or route to find the Decision element. Search results appear in a single list, ordered by relevance. Exact matches rank before synonym matches, and Flow Builder highlights the search term in each element label. Elements without synonyms, including custom actions, still appear when your search term matches their labels.

**How:** Synonym search is automatically available when you open Flow Builder. On the canvas, click **+** on a connector, and then enter a term in the search field.