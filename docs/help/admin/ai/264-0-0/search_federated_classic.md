---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a13386b91e4598351ac0ff8956f25f8c4632fc485b972d2954a23b6e06c9f149
title: Federated Search in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_federated_classic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_federated_classic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5d6193c9c3809563186bf8c38a0ad0e2cfb9f764f15782a7dc8f27cecf952fd
description: Understand how users see and interact with external search results in Salesforce Classic.
products:
  - Cross Cloud
release: "264"
---
# Federated Search in Salesforce Classic

Understand how users see and interact with external search results in Salesforce Classic.

- External results are included within the list of all searchable objects in alphabetical order.
- The new external source doesn’t appear immediately at the top of the search results list because it’s new. Users can pin the object to the top of search results by hovering over the object name in the search results object list and clicking the pin icon.
- The external source name on the search results page is the name that was entered when the source was defined.
- External results also appear in console and Experience Cloud site search results.
- External results appear in instant results.
- Which fields are searchable, relevance ranking, and any advanced search features (like spell correction) are applied per the external data source. Verify with the external search provider how it searches for content and which special features it offers.
- Salesforce search features (lemmatization, spell correction, nicknames, and synonym group features) and relevance ranking aren’t applied to external search results.
- The ability to sort results depends on whether the external search provider supports sorting on certain fields. Options to sort by Relevance and Display URL are always available. However, if the external search provider doesn’t support these options, selecting the option doesn’t sort results. If the provider supports sorting for other fields, those options appear in the sorting dropdown. Sorting isn’t available for all fields.